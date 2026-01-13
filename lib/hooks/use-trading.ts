"use client"

import { useState } from "react"
import useSWR from "swr"
import type { Order, PositionWithMarket, Trade } from "@/lib/db/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useOrders(walletAddress: string | null, marketId?: string) {
  const searchParams = new URLSearchParams()
  if (walletAddress) searchParams.set("wallet", walletAddress)
  if (marketId) searchParams.set("market_id", marketId)

  const { data, error, isLoading, mutate } = useSWR<Order[]>(
    walletAddress ? `/api/orders?${searchParams.toString()}` : null,
    fetcher,
  )

  return {
    orders: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function usePositions(walletAddress: string | null) {
  const { data, error, isLoading, mutate } = useSWR<PositionWithMarket[]>(
    walletAddress ? `/api/positions?wallet=${walletAddress}` : null,
    fetcher,
  )

  return {
    positions: data || [],
    isLoading,
    isError: error,
    mutate,
  }
}

export function useTrades(walletAddress?: string, marketId?: string) {
  const searchParams = new URLSearchParams()
  if (walletAddress) searchParams.set("wallet", walletAddress)
  if (marketId) searchParams.set("market_id", marketId)

  const { data, error, isLoading } = useSWR<Trade[]>(`/api/trades?${searchParams.toString()}`, fetcher)

  return {
    trades: data || [],
    isLoading,
    isError: error,
  }
}

interface PlaceOrderParams {
  market_id: string
  wallet_address: string
  side: "YES" | "NO"
  order_type: "limit" | "market"
  direction: "buy" | "sell"
  price: number
  quantity: number
}

export function usePlaceOrder() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const placeOrder = async (params: PlaceOrderParams) => {
    setIsSubmitting(true)
    setError(null)

    try {
      // Validate order first
      const validateRes = await fetch("/api/orders/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      })

      const validation = await validateRes.json()

      if (!validation.isValid) {
        throw new Error(validation.errors.join(", "))
      }

      // Place the order
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      })

      if (!orderRes.ok) {
        const errorData = await orderRes.json()
        throw new Error(errorData.error || "Failed to place order")
      }

      const order = await orderRes.json()

      // Trigger matching
      const matchRes = await fetch("/api/orders/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: order.id }),
      })

      const matchResult = await matchRes.json()

      return { order, matchResult }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(message)
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }

  const cancelOrder = async (orderId: string, walletAddress: string) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const res = await fetch(`/api/orders/${orderId}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallet_address: walletAddress }),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Failed to cancel order")
      }

      return await res.json()
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(message)
      throw err
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    placeOrder,
    cancelOrder,
    isSubmitting,
    error,
  }
}
