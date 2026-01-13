// Contract configuration constants

export const FEE_PERCENTAGE = 0.01

export const TRADING_CONFIG = {
  // Fee in basis points (1% = 100 bps)
  FEE_BPS: 100,
  BPS_DENOMINATOR: 10000,

  // USDC has 6 decimals
  USDC_DECIMALS: 6,

  // Share price is 1 USDC = 1 share
  SHARE_PRICE: 1_000_000, // 1 USDC in 6 decimals

  // Dispute window after resolution
  DISPUTE_WINDOW_HOURS: 48,
} as const

export const MARKET_CATEGORIES = [
  "Politics",
  "Sports",
  "Crypto",
  "Finance",
  "Entertainment",
  "Science",
  "Technology",
  "Other",
] as const

export type MarketCategory = (typeof MARKET_CATEGORIES)[number]

// Helper functions
export function calculateFee(amount: bigint): bigint {
  return (amount * BigInt(TRADING_CONFIG.FEE_BPS)) / BigInt(TRADING_CONFIG.BPS_DENOMINATOR)
}

export function calculateNetAmount(grossAmount: bigint): bigint {
  const fee = calculateFee(grossAmount)
  return grossAmount - fee
}

export function formatUSDC(amount: bigint): string {
  const value = Number(amount) / 10 ** TRADING_CONFIG.USDC_DECIMALS
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value)
}

export function parseUSDC(value: string | number): bigint {
  const numValue = typeof value === "string" ? Number.parseFloat(value) : value
  return BigInt(Math.floor(numValue * 10 ** TRADING_CONFIG.USDC_DECIMALS))
}

// Calculate implied probability from share totals
export function calculateProbability(yesShares: bigint, noShares: bigint): number {
  const total = yesShares + noShares
  if (total === 0n) return 50 // Default to 50% if no trades
  return Number((yesShares * 100n) / total)
}
