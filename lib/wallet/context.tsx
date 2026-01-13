"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

interface WalletState {
  address: string | null
  isConnected: boolean
  isConnecting: boolean
  chainId: number | null
}

interface WalletContextType extends WalletState {
  connect: () => Promise<void>
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | null>(null)

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    chainId: null,
  })

  const connect = useCallback(async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      alert("Por favor instala MetaMask u otra wallet Web3")
      return
    }

    setState((prev) => ({ ...prev, isConnecting: true }))

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      })

      const chainId = await window.ethereum.request({
        method: "eth_chainId",
      })

      if (accounts && accounts.length > 0) {
        const address = accounts[0] as string

        // NO crear cuenta automáticamente - el usuario debe registrarse
        setState({
          address,
          isConnected: true,
          isConnecting: false,
          chainId: Number.parseInt(chainId as string, 16),
        })
      }
    } catch (error) {
      console.error("Error conectando wallet:", error)
      setState((prev) => ({ ...prev, isConnecting: false }))
      alert("Error al conectar la wallet. Por favor intenta de nuevo.")
    }
  }, [])

  const disconnect = useCallback(() => {
    setState({
      address: null,
      isConnected: false,
      isConnecting: false,
      chainId: null,
    })
  }, [])

  // Listen for account changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect()
      } else if (accounts[0] !== state.address) {
        setState((prev) => ({ ...prev, address: accounts[0] }))
      }
    }

    const handleChainChanged = (chainId: string) => {
      setState((prev) => ({ ...prev, chainId: Number.parseInt(chainId, 16) }))
    }

    window.ethereum.on("accountsChanged", handleAccountsChanged)
    window.ethereum.on("chainChanged", handleChainChanged)

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged)
      window.ethereum?.removeListener("chainChanged", handleChainChanged)
    }
  }, [state.address, disconnect])

  // NO auto-conectar al recargar - el usuario debe conectar manualmente
  // Esto previene la reconexión automática después de desconectar

  return <WalletContext.Provider value={{ ...state, connect, disconnect }}>{children}</WalletContext.Provider>
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}

// Type declaration for window.ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>
      on: (event: string, handler: (...args: unknown[]) => void) => void
      removeListener: (event: string, handler: (...args: unknown[]) => void) => void
    }
  }
}
