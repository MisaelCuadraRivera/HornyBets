import { sql } from "@/lib/db"
import type { Order, Trade, OrderSide, OrderDirection } from "@/lib/db/types"
import { FEE_PERCENTAGE } from "@/lib/contracts/config"

interface MatchResult {
  trades: Trade[]
  remainingQuantity: number
  totalFilled: number
  averagePrice: number
}

interface OrderWithUser extends Order {
  wallet_address: string
}

/**
 * Core order matching engine for the prediction market
 * Implements price-time priority matching algorithm
 */
export class MatchingEngine {
  private marketId: string

  constructor(marketId: string) {
    this.marketId = marketId
  }

  /**
   * Match an incoming order against the order book
   */
  async matchOrder(incomingOrder: Order, walletAddress: string): Promise<MatchResult> {
    const trades: Trade[] = []
    let remainingQuantity = Number(incomingOrder.quantity)
    let totalFilled = 0
    let totalCost = 0

    // Get matching orders from the opposite side
    const matchingOrders = await this.getMatchingOrders(
      incomingOrder.side,
      incomingOrder.direction,
      Number(incomingOrder.price),
    )

    for (const makerOrder of matchingOrders) {
      if (remainingQuantity <= 0) break

      // Skip self-matching
      if (makerOrder.wallet_address.toLowerCase() === walletAddress.toLowerCase()) {
        continue
      }

      const makerAvailable = Number(makerOrder.quantity) - Number(makerOrder.filled_quantity)
      const fillQuantity = Math.min(remainingQuantity, makerAvailable)
      const fillPrice = Number(makerOrder.price) // Maker's price takes priority

      // Calculate fee (1% of trade value)
      const tradeValue = fillQuantity * fillPrice
      const fee = tradeValue * FEE_PERCENTAGE

      // Determine buyer and seller
      const isBuyer = incomingOrder.direction === "buy"
      const buyerId = isBuyer ? incomingOrder.user_id : makerOrder.user_id
      const sellerId = isBuyer ? makerOrder.user_id : incomingOrder.user_id

      // Create trade record
      const tradeResult = await sql<Trade[]>`
        INSERT INTO trades (
          market_id, buyer_id, seller_id, maker_order_id, taker_order_id,
          side, price, quantity, total_usdc, fee_usdc
        )
        VALUES (
          ${this.marketId}, ${buyerId}, ${sellerId}, ${makerOrder.id}, ${incomingOrder.id},
          ${incomingOrder.side}, ${fillPrice}, ${fillQuantity}, ${tradeValue}, ${fee}
        )
        RETURNING *
      `

      trades.push(tradeResult[0])

      // Update maker order
      const newMakerFilled = Number(makerOrder.filled_quantity) + fillQuantity
      const makerStatus = newMakerFilled >= Number(makerOrder.quantity) ? "filled" : "partial"

      await sql`
        UPDATE orders 
        SET filled_quantity = ${newMakerFilled}, status = ${makerStatus}, updated_at = NOW()
        WHERE id = ${makerOrder.id}
      `

      // Update positions for both parties
      await this.updatePositions(buyerId, sellerId, incomingOrder.side, fillQuantity, fillPrice)

      remainingQuantity -= fillQuantity
      totalFilled += fillQuantity
      totalCost += fillQuantity * fillPrice
    }

    // Update incoming order status
    const takerFilled = Number(incomingOrder.filled_quantity) + totalFilled
    let takerStatus: string

    if (takerFilled >= Number(incomingOrder.quantity)) {
      takerStatus = "filled"
    } else if (takerFilled > 0) {
      takerStatus = "partial"
    } else {
      takerStatus = "open"
    }

    await sql`
      UPDATE orders 
      SET filled_quantity = ${takerFilled}, status = ${takerStatus}, updated_at = NOW()
      WHERE id = ${incomingOrder.id}
    `

    // Update market volume and prices
    if (totalFilled > 0) {
      await this.updateMarketStats(totalCost)
    }

    return {
      trades,
      remainingQuantity,
      totalFilled,
      averagePrice: totalFilled > 0 ? totalCost / totalFilled : 0,
    }
  }

  /**
   * Get orders that can match with the incoming order
   * For a BUY order: find SELL orders at or below the buy price
   * For a SELL order: find BUY orders at or above the sell price
   */
  private async getMatchingOrders(side: OrderSide, direction: OrderDirection, price: number): Promise<OrderWithUser[]> {
    const oppositeDirection = direction === "buy" ? "sell" : "buy"

    if (direction === "buy") {
      // Buyer wants lowest sell prices first
      return sql<OrderWithUser[]>`
        SELECT o.*, u.wallet_address
        FROM orders o
        JOIN users u ON o.user_id = u.id
        WHERE o.market_id = ${this.marketId}
          AND o.side = ${side}
          AND o.direction = ${oppositeDirection}
          AND o.status IN ('open', 'partial')
          AND o.price <= ${price}
          AND o.quantity > o.filled_quantity
        ORDER BY o.price ASC, o.created_at ASC
      `
    } else {
      // Seller wants highest buy prices first
      return sql<OrderWithUser[]>`
        SELECT o.*, u.wallet_address
        FROM orders o
        JOIN users u ON o.user_id = u.id
        WHERE o.market_id = ${this.marketId}
          AND o.side = ${side}
          AND o.direction = ${oppositeDirection}
          AND o.status IN ('open', 'partial')
          AND o.price >= ${price}
          AND o.quantity > o.filled_quantity
        ORDER BY o.price DESC, o.created_at ASC
      `
    }
  }

  /**
   * Update positions for buyer and seller after a trade
   */
  private async updatePositions(
    buyerId: string,
    sellerId: string,
    side: OrderSide,
    quantity: number,
    price: number,
  ): Promise<void> {
    const costBasis = quantity * price
    const shareColumn = side === "YES" ? "yes_shares" : "no_shares"
    const costColumn = side === "YES" ? "yes_cost_basis" : "no_cost_basis"

    // Update buyer position (add shares)
    await sql`
      INSERT INTO positions (user_id, market_id, ${sql.unsafe(shareColumn)}, ${sql.unsafe(costColumn)})
      VALUES (${buyerId}, ${this.marketId}, ${quantity}, ${costBasis})
      ON CONFLICT (user_id, market_id)
      DO UPDATE SET
        ${sql.unsafe(shareColumn)} = positions.${sql.unsafe(shareColumn)} + ${quantity},
        ${sql.unsafe(costColumn)} = positions.${sql.unsafe(costColumn)} + ${costBasis},
        updated_at = NOW()
    `

    // Update seller position (remove shares, calculate realized P&L)
    await sql`
      INSERT INTO positions (user_id, market_id, ${sql.unsafe(shareColumn)}, ${sql.unsafe(costColumn)})
      VALUES (${sellerId}, ${this.marketId}, ${-quantity}, ${-costBasis})
      ON CONFLICT (user_id, market_id)
      DO UPDATE SET
        ${sql.unsafe(shareColumn)} = positions.${sql.unsafe(shareColumn)} - ${quantity},
        ${sql.unsafe(costColumn)} = GREATEST(0, positions.${sql.unsafe(costColumn)} - ${costBasis}),
        updated_at = NOW()
    `
  }

  /**
   * Update market statistics after trades
   */
  private async updateMarketStats(tradedVolume: number): Promise<void> {
    // Calculate new prices from order book
    const [yesBestBid, yesBestAsk] = await Promise.all([
      sql<{ price: number }[]>`
        SELECT price FROM orders 
        WHERE market_id = ${this.marketId} AND side = 'YES' AND direction = 'buy' 
          AND status IN ('open', 'partial') AND quantity > filled_quantity
        ORDER BY price DESC LIMIT 1
      `,
      sql<{ price: number }[]>`
        SELECT price FROM orders 
        WHERE market_id = ${this.marketId} AND side = 'YES' AND direction = 'sell' 
          AND status IN ('open', 'partial') AND quantity > filled_quantity
        ORDER BY price ASC LIMIT 1
      `,
    ])

    // Mid price or default to 0.5
    const yesPrice =
      yesBestBid.length > 0 && yesBestAsk.length > 0
        ? (Number(yesBestBid[0].price) + Number(yesBestAsk[0].price)) / 2
        : yesBestBid.length > 0
          ? Number(yesBestBid[0].price)
          : yesBestAsk.length > 0
            ? Number(yesBestAsk[0].price)
            : 0.5

    const noPrice = 1 - yesPrice

    await sql`
      UPDATE markets 
      SET 
        total_volume = total_volume + ${tradedVolume},
        yes_price = ${yesPrice},
        no_price = ${noPrice},
        updated_at = NOW()
      WHERE id = ${this.marketId}
    `
  }
}

/**
 * Process a new order through the matching engine
 */
export async function processOrder(orderId: string): Promise<MatchResult> {
  // Get the order with user info
  const orders = await sql<OrderWithUser[]>`
    SELECT o.*, u.wallet_address
    FROM orders o
    JOIN users u ON o.user_id = u.id
    WHERE o.id = ${orderId}
  `

  if (orders.length === 0) {
    throw new Error("Order not found")
  }

  const order = orders[0]
  const engine = new MatchingEngine(order.market_id)

  return engine.matchOrder(order, order.wallet_address)
}
