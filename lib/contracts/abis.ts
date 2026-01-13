// Simplified ABIs for contract interaction
export const ERC20_ABI = [
  {
    name: "approve",
    type: "function",
    inputs: [
      { name: "spender", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ type: "bool" }],
  },
  {
    name: "balanceOf",
    type: "function",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "allowance",
    type: "function",
    inputs: [
      { name: "owner", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [{ type: "uint256" }],
  },
]

export const MARKET_FACTORY_ABI = [
  {
    name: "createMarket",
    type: "function",
    inputs: [
      { name: "title", type: "string" },
      { name: "description", type: "string" },
      { name: "resolutionSource", type: "string" },
      { name: "resolutionDate", type: "uint256" },
    ],
    outputs: [{ name: "marketAddress", type: "address" }],
  },
  {
    name: "marketCount",
    type: "function",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "markets",
    type: "function",
    inputs: [{ name: "index", type: "uint256" }],
    outputs: [{ type: "address" }],
  },
]

export const MARKET_ABI = [
  {
    name: "buy",
    type: "function",
    inputs: [
      { name: "isYes", type: "bool" },
      { name: "amount", type: "uint256" },
      { name: "maxPrice", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "sell",
    type: "function",
    inputs: [
      { name: "isYes", type: "bool" },
      { name: "amount", type: "uint256" },
      { name: "minPrice", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "claim",
    type: "function",
    inputs: [],
    outputs: [],
  },
  {
    name: "getPosition",
    type: "function",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      { name: "yesShares", type: "uint256" },
      { name: "noShares", type: "uint256" },
    ],
  },
  {
    name: "yesPrice",
    type: "function",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "noPrice",
    type: "function",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
]

export const FEE_COLLECTOR_ABI = [
  {
    name: "collectedFees",
    type: "function",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    name: "withdraw",
    type: "function",
    inputs: [{ name: "to", type: "address" }],
    outputs: [],
  },
]
