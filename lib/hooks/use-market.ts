"use client"

import useSWR from "swr"
import type { MarketWithCategory, OrderBook } from "@/lib/db/types"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useMarket(marketId: string) {
  const { data, error, isLoading, mutate } = useSWR<MarketWithCategory>(
    marketId ? `/api/markets/${marketId}` : null,
    fetcher,
  )

  return {
    market: data,
    isLoading,
    isError: error,
    mutate,
  }
}

export function useMarkets(params?: {
  category?: string
  status?: string
  sort?: string
  limit?: number
}) {
  const searchParams = new URLSearchParams()
  if (params?.category) searchParams.set("category", params.category)
  if (params?.status) searchParams.set("status", params.status)
  if (params?.sort) searchParams.set("sort", params.sort)
  if (params?.limit) searchParams.set("limit", params.limit.toString())

  const { data, error, isLoading, mutate } = useSWR<{
    markets: MarketWithCategory[]
    total: number
  }>(`/api/markets?${searchParams.toString()}`, fetcher)

  return {
    markets: data?.markets || [],
    total: data?.total || 0,
    isLoading,
    isError: error,
    mutate,
  }
}

export function useOrderBook(marketId: string) {
  const { data, error, isLoading, mutate } = useSWR<OrderBook>(
    marketId ? `/api/markets/${marketId}/orderbook` : null,
    fetcher,
    { refreshInterval: 5000 }, // Refresh every 5 seconds
  )

  return {
    orderBook: data,
    isLoading,
    isError: error,
    mutate,
  }
}
