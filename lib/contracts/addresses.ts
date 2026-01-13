// Contract addresses for different networks

export const CONTRACT_ADDRESSES = {
  // Ethereum Mainnet
  1: {
    usdc: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    marketFactory: "", // To be deployed
    feeCollector: "", // To be deployed
  },
  // Polygon Mainnet
  137: {
    usdc: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174",
    marketFactory: "",
    feeCollector: "",
  },
  // Base Mainnet
  8453: {
    usdc: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    marketFactory: "",
    feeCollector: "",
  },
  // Sepolia Testnet
  11155111: {
    usdc: "", // Deploy mock USDC for testing
    marketFactory: "",
    feeCollector: "",
  },
  // Base Sepolia Testnet (recommended for testing)
  84532: {
    usdc: "", // Deploy mock USDC for testing
    marketFactory: "",
    feeCollector: "",
  },
} as const

export type SupportedChainId = keyof typeof CONTRACT_ADDRESSES

export function getContractAddresses(chainId: number) {
  const addresses = CONTRACT_ADDRESSES[chainId as SupportedChainId]
  if (!addresses) {
    throw new Error(`Unsupported chain ID: ${chainId}`)
  }
  return addresses
}
