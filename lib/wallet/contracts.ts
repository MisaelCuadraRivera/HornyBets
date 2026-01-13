import { CONTRACT_ADDRESSES } from "@/lib/contracts/addresses"
import { MARKET_ABI, MARKET_FACTORY_ABI, ERC20_ABI } from "@/lib/contracts/abis"

// USDC address on Base
const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"

export async function getContract(address: string, abi: object[]) {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("No wallet connected")
  }

  // We'll use ethers.js pattern but with raw ethereum calls for simplicity
  return {
    address,
    abi,
    call: async (method: string, params: unknown[] = []) => {
      // Encode function call
      // In production, use ethers.js or viem
      return window.ethereum?.request({
        method: "eth_call",
        params: [{ to: address, data: encodeFunctionData(abi, method, params) }, "latest"],
      })
    },
    send: async (method: string, params: unknown[] = [], value = "0x0") => {
      const accounts = await window.ethereum?.request({ method: "eth_accounts" })
      if (!accounts || (accounts as string[]).length === 0) throw new Error("No account connected")

      return window.ethereum?.request({
        method: "eth_sendTransaction",
        params: [
          {
            from: (accounts as string[])[0],
            to: address,
            data: encodeFunctionData(abi, method, params),
            value,
          },
        ],
      })
    },
  }
}

// Simplified ABI encoder (in production, use ethers.js)
function encodeFunctionData(abi: object[], method: string, params: unknown[]): string {
  // This is a placeholder - in production use ethers.js or viem
  // For now, return empty data
  console.log("Encoding:", method, params)
  return "0x"
}

export async function approveUSDC(spender: string, amount: bigint) {
  const contract = await getContract(USDC_ADDRESS, ERC20_ABI)
  return contract.send("approve", [spender, amount.toString()])
}

export async function createMarket(
  title: string,
  description: string,
  resolutionSource: string,
  resolutionDate: number,
) {
  const chainId = await window.ethereum?.request({ method: "eth_chainId" })
  const addresses = CONTRACT_ADDRESSES[Number.parseInt(chainId as string, 16) as keyof typeof CONTRACT_ADDRESSES]

  if (!addresses) throw new Error("Unsupported chain")

  const contract = await getContract(addresses.marketFactory, MARKET_FACTORY_ABI)
  return contract.send("createMarket", [title, description, resolutionSource, resolutionDate])
}

export async function buyShares(marketAddress: string, isYes: boolean, amount: bigint, maxPrice: bigint) {
  const contract = await getContract(marketAddress, MARKET_ABI)
  return contract.send("buy", [isYes, amount.toString(), maxPrice.toString()])
}

export async function sellShares(marketAddress: string, isYes: boolean, amount: bigint, minPrice: bigint) {
  const contract = await getContract(marketAddress, MARKET_ABI)
  return contract.send("sell", [isYes, amount.toString(), minPrice.toString()])
}

export async function claimWinnings(marketAddress: string) {
  const contract = await getContract(marketAddress, MARKET_ABI)
  return contract.send("claim", [])
}

export { USDC_ADDRESS }
