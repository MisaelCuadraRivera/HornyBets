import { sql } from "@/lib/db"
import type { OrderSide, OrderDirection, Market } from "@/lib/db/types"

export interface OrderValidation {
  isValid: boolean
  errors: string[]
}

export interface OrderParams {
  marketId: string
  walletAddress: string
  side: OrderSide
  direction: OrderDirection
  price: number
  quantity: number
}

/**
 * Validate an order before submission
 */
export async function validateOrder(params: OrderParams): Promise<OrderValidation> {
  const errors: string[] = []

  // Price validation
  if (params.price <= 0 || params.price >= 1) {
    errors.push("Price must be between 0 and 1 (exclusive)")
  }

  // Quantity validation
  if (params.quantity <= 0) {
    errors.push("Quantity must be greater than 0")
  }

  if (params.quantity < 0.01) {
    errors.push("Minimum order size is 0.01 shares")
  }

  // Market validation
  const markets = await sql<Market[]>`
    SELECT * FROM markets WHERE id = ${params.marketId}
  `

  if (markets.length === 0) {
    errors.push("Market not found")
  } else {
    const market = markets[0]

    if (market.status !== "active") {
      errors.push(`Market is ${market.status}, not accepting orders`)
    }

    if (new Date(market.resolution_date) < new Date()) {
      errors.push("Market has passed resolution date")
    }
  }

  // Wallet validation
  if (!params.walletAddress || !/^0x[a-fA-F0-9]{40}$/.test(params.walletAddress)) {
    errors.push("Invalid wallet address")
  }

  // Side validation
  if (!["YES", "NO"].includes(params.side)) {
    errors.push("Side must be YES or NO")
  }

  // Direction validation
  if (!["buy", "sell"].includes(params.direction)) {
    errors.push("Direction must be buy or sell")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Check if user has sufficient shares to sell
 */
export async function validateSellOrder(
  walletAddress: string,
  marketId: string,
  side: OrderSide,
  quantity: number,
): Promise<OrderValidation> {
  const errors: string[] = []

  const positions = await sql<{ yes_shares: number; no_shares: number }[]>`
    SELECT p.yes_shares, p.no_shares
    FROM positions p
    JOIN users u ON p.user_id = u.id
    WHERE u.wallet_address = ${walletAddress.toLowerCase()}
      AND p.market_id = ${marketId}
  `

  if (positions.length === 0) {
    errors.push("No position found in this market")
  } else {
    const position = positions[0]
    const availableShares = side === "YES" ? position.yes_shares : position.no_shares

    if (Number(availableShares) < quantity) {
      errors.push(`Insufficient shares. Available: ${availableShares}, Requested: ${quantity}`)
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}

/**
 * Calculate required USDC for a buy order
 */
export function calculateRequiredUSDC(price: number, quantity: number): number {
  return price * quantity
}

/**
 * Validate order doesn't exceed position limits
 */
export async function validatePositionLimit(
  walletAddress: string,
  marketId: string,
  side: OrderSide,
  additionalShares: number,
  maxPositionSize = 100000,
): Promise<OrderValidation> {
  const errors: string[] = []

  const positions = await sql<{ yes_shares: number; no_shares: number }[]>`
    SELECT p.yes_shares, p.no_shares
    FROM positions p
    JOIN users u ON p.user_id = u.id
    WHERE u.wallet_address = ${walletAddress.toLowerCase()}
      AND p.market_id = ${marketId}
  `

  const currentShares =
    positions.length > 0 ? (side === "YES" ? Number(positions[0].yes_shares) : Number(positions[0].no_shares)) : 0

  if (currentShares + additionalShares > maxPositionSize) {
    errors.push(`Order would exceed maximum position size of ${maxPositionSize} shares`)
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}
