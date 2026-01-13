// Contract types for frontend integration

export interface MarketInfo {
  address: string
  question: string
  description: string
  sourceOfTruth: string
  category: string
  resolutionDate: number
  status: MarketStatus
  outcome: MarketOutcome
  totalYesShares: bigint
  totalNoShares: bigint
  totalVolume: bigint
}

export enum MarketStatus {
  Open = 0,
  Resolved = 1,
  Disputed = 2,
}

export enum MarketOutcome {
  Unresolved = 0,
  Yes = 1,
  No = 2,
}

export interface UserPosition {
  yesShares: bigint
  noShares: bigint
}

export interface Order {
  id: string
  marketAddress: string
  user: string
  side: "YES" | "NO"
  type: "BUY" | "SELL"
  price: number // 0-100 representing cents
  amount: bigint
  filled: bigint
  status: "OPEN" | "FILLED" | "CANCELLED"
  createdAt: Date
}

export interface Trade {
  id: string
  marketAddress: string
  maker: string
  taker: string
  side: "YES" | "NO"
  price: number
  amount: bigint
  timestamp: Date
  txHash?: string
}

// Contract ABIs (simplified for type generation)
export const MARKET_FACTORY_ABI = [
  "function createMarket(string question, string description, string sourceOfTruth, string category, uint256 resolutionDate) returns (address)",
  "function getMarketCount() view returns (uint256)",
  "function getAllMarkets() view returns (address[])",
  "function markets(uint256) view returns (address)",
  "function isMarket(address) view returns (bool)",
  "function creationFee() view returns (uint256)",
  "event MarketCreated(address indexed market, address indexed creator, string question, uint256 resolutionDate)",
] as const

export const MARKET_ABI = [
  "function buyYes(uint256 usdcAmount)",
  "function buyNo(uint256 usdcAmount)",
  "function sellYes(uint256 shares)",
  "function sellNo(uint256 shares)",
  "function claimPayout()",
  "function getPosition(address user) view returns (uint256 yes, uint256 no)",
  "function getMarketInfo() view returns (string question, string description, string sourceOfTruth, string category, uint256 resolutionDate, uint8 status, uint8 outcome, uint256 totalYesShares, uint256 totalNoShares, uint256 totalVolume)",
  "function yesShares(address) view returns (uint256)",
  "function noShares(address) view returns (uint256)",
  "function status() view returns (uint8)",
  "function outcome() view returns (uint8)",
  "event SharesBought(address indexed user, bool isYes, uint256 shares, uint256 cost)",
  "event SharesSold(address indexed user, bool isYes, uint256 shares, uint256 payout)",
  "event MarketResolved(uint8 outcome)",
  "event PayoutClaimed(address indexed user, uint256 amount)",
] as const

export const FEE_COLLECTOR_ABI = [
  "function collectFees(uint256 amount)",
  "function withdrawFees(address to, uint256 amount)",
  "function getBalance() view returns (uint256)",
  "event FeesCollected(address indexed from, uint256 amount)",
  "event FeesWithdrawn(address indexed to, uint256 amount)",
] as const

export const ERC20_ABI = [
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
] as const
