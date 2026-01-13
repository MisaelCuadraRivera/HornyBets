import type { OrderBook, OrderBookEntry } from "@/lib/db/types"

/**
 * Calculate the implied probability (price) from order book depth
 */
export function calculateImpliedProbability(bids: OrderBookEntry[], asks: OrderBookEntry[]): number {
  if (bids.length === 0 && asks.length === 0) return 0.5

  const bestBid = bids.length > 0 ? bids[0].price : 0
  const bestAsk = asks.length > 0 ? asks[0].price : 1

  // Mid-market price
  return (bestBid + bestAsk) / 2
}

/**
 * Calculate expected slippage for a market order of given size
 */
export function calculateSlippage(
  orders: OrderBookEntry[],
  quantity: number,
  isBuy: boolean,
): { averagePrice: number; totalCost: number; slippage: number } {
  if (orders.length === 0) {
    return { averagePrice: 0, totalCost: 0, slippage: 0 }
  }

  let remaining = quantity
  let totalCost = 0

  // Sort orders: buyers want lowest asks, sellers want highest bids
  const sortedOrders = [...orders].sort((a, b) => (isBuy ? a.price - b.price : b.price - a.price))

  for (const order of sortedOrders) {
    if (remaining <= 0) break

    const fillAmount = Math.min(remaining, order.quantity)
    totalCost += fillAmount * order.price
    remaining -= fillAmount
  }

  const filledQuantity = quantity - remaining
  const averagePrice = filledQuantity > 0 ? totalCost / filledQuantity : 0
  const bestPrice = sortedOrders[0]?.price || 0
  const slippage = bestPrice > 0 ? Math.abs(averagePrice - bestPrice) / bestPrice : 0

  return {
    averagePrice,
    totalCost,
    slippage,
  }
}

/**
 * Calculate potential profit/loss for a position
 */
export function calculatePnL(
  shares: number,
  costBasis: number,
  currentPrice: number,
): { unrealizedPnL: number; percentReturn: number } {
  const currentValue = shares * currentPrice
  const unrealizedPnL = currentValue - costBasis
  const percentReturn = costBasis > 0 ? (unrealizedPnL / costBasis) * 100 : 0

  return { unrealizedPnL, percentReturn }
}

/**
 * Calculate payout on market resolution
 */
export function calculatePayout(yesShares: number, noShares: number, outcome: boolean | null): number {
  if (outcome === null) return 0
  return outcome ? yesShares : noShares
}

/**
 * Get best bid and ask prices from order book
 */
export function getBestPrices(orderBook: OrderBook): {
  yesBestBid: number | null
  yesBestAsk: number | null
  noBestBid: number | null
  noBestAsk: number | null
} {
  return {
    yesBestBid: orderBook.yes_bids[0]?.price || null,
    yesBestAsk: orderBook.yes_asks[0]?.price || null,
    noBestBid: orderBook.no_bids[0]?.price || null,
    noBestAsk: orderBook.no_asks[0]?.price || null,
  }
}

/**
 * Calculate order book depth (total liquidity) at each price level
 */
export function calculateDepth(orders: OrderBookEntry[]): number {
  return orders.reduce((sum, order) => sum + order.quantity * order.price, 0)
}

/**
 * Format price as percentage
 */
export function formatPriceAsPercent(price: number): string {
  return `${(price * 100).toFixed(1)}%`
}

/**
 * Format USDC amount
 */
export function formatUSDC(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
