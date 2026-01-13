"use client"

import { useState, useEffect } from "react"
import { useMarket } from "@/lib/hooks/use-market"
import { OrderBook } from "@/components/trading/order-book"
import { TradePanel } from "@/components/trading/trade-panel"
import { LadderTradePanel } from "@/components/trading/ladder-trade-panel"
import { ClosestWinsPanel } from "@/components/trading/closest-wins-panel"
import { PriceChart } from "@/components/trading/price-chart"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Calendar, ExternalLink, Clock, Layers, Target, Zap, Swords } from "lucide-react"
import Link from "next/link"
import type { LadderOption, ClosestWinsTicket } from "@/lib/db/types"

interface MarketDetailProps {
  marketId: string
}

export function MarketDetail({ marketId }: MarketDetailProps) {
  const { market, isLoading } = useMarket(marketId)
  const [ladderOptions, setLadderOptions] = useState<LadderOption[]>([])
  const [closestWinsTickets, setClosestWinsTickets] = useState<ClosestWinsTicket[]>([])
  const [closestWinsStats, setClosestWinsStats] = useState<{ count: number; avg_value: number } | null>(null)
  const [loadingLadder, setLoadingLadder] = useState(false)
  const [loadingClosest, setLoadingClosest] = useState(false)

  // Load ladder options if market is ladder type
  useEffect(() => {
    if (market?.market_type === "ladder") {
      setLoadingLadder(true)
      fetch(`/api/markets/${marketId}/ladder`)
        .then((res) => res.json())
        .then((data) => {
          setLadderOptions(data.options || [])
        })
        .catch(console.error)
        .finally(() => setLoadingLadder(false))
    }
  }, [market?.market_type, marketId])

  // Load closest wins tickets if market is closest_wins type
  useEffect(() => {
    if (market?.market_type === "closest_wins") {
      setLoadingClosest(true)
      fetch(`/api/markets/${marketId}/closest-wins`)
        .then((res) => res.json())
        .then((data) => {
          setClosestWinsTickets(data.tickets || [])
          setClosestWinsStats(data.stats || null)
        })
        .catch(console.error)
        .finally(() => setLoadingClosest(false))
    }
  }, [market?.market_type, marketId])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!market) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold text-foreground">Market not found</h2>
        <p className="mt-2 text-muted-foreground">This market may have been removed or doesn&apos;t exist.</p>
        <Link href="/markets" className="mt-4 inline-block text-primary hover:underline">
          Browse all markets
        </Link>
      </div>
    )
  }

  const yesPercent = Math.round(market.yes_price * 100)
  const resolutionDate = new Date(market.resolution_date)

  // Get market type badge
  const getMarketTypeBadge = () => {
    switch (market.market_type) {
      case "ladder":
        return (
          <Badge variant="outline" className="border-electric-blue text-electric-blue">
            <Layers className="h-3 w-3 mr-1" />
            Escalera
          </Badge>
        )
      case "closest_wins":
        return (
          <Badge variant="outline" className="border-fire-orange text-fire-orange">
            <Target className="h-3 w-3 mr-1" />
            Closest Wins
          </Badge>
        )
      case "flash":
        return (
          <Badge variant="outline" className="border-fire-orange text-fire-orange">
            <Zap className="h-3 w-3 mr-1" />
            Flash
          </Badge>
        )
      case "creator":
        return (
          <Badge variant="outline" className="border-primary text-primary">
            <Swords className="h-3 w-3 mr-1" />
            Batalla
          </Badge>
        )
      default:
        return null
    }
  }

  // Render appropriate trading panel based on market type
  const renderTradingPanel = () => {
    if (market.market_type === "ladder") {
      if (loadingLadder) {
        return (
          <Card>
            <CardContent className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </CardContent>
          </Card>
        )
      }
      return <LadderTradePanel marketId={marketId} ladderOptions={ladderOptions} />
    }

    if (market.market_type === "closest_wins") {
      if (loadingClosest) {
        return (
          <Card>
            <CardContent className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </CardContent>
          </Card>
        )
      }
      return (
        <ClosestWinsPanel
          marketId={marketId}
          tickets={closestWinsTickets}
          stats={closestWinsStats || undefined}
        />
      )
    }

    // Default binary market
    return <TradePanel marketId={marketId} yesPrice={market.yes_price} noPrice={market.no_price} />
  }

  return (
    <div className="space-y-6">
      {/* Market Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-start gap-3">
          {market.category_name && <Badge variant="secondary">{market.category_name}</Badge>}
          {getMarketTypeBadge()}
          <Badge variant="outline" className="capitalize">
            {market.status}
          </Badge>
          {market.is_flash && (
            <Badge className="bg-fire-orange/20 text-fire-orange border-fire-orange/50">
              <Zap className="h-3 w-3 mr-1" />
              Flash
            </Badge>
          )}
          {market.is_live && (
            <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 animate-pulse">
              🔴 LIVE
            </Badge>
          )}
        </div>

        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{market.title}</h1>

        {market.description && <p className="max-w-3xl text-muted-foreground whitespace-pre-line">{market.description}</p>}

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Resolves {resolutionDate.toLocaleDateString()}
          </span>
          <span className="flex items-center gap-2">
            <ExternalLink className="h-4 w-4" />
            {market.resolution_source}
          </span>
          {market.dispute_deadline && (
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Dispute until {new Date(market.dispute_deadline).toLocaleDateString()}
            </span>
          )}
          {market.is_flash && market.flash_end_time && (
            <span className="flex items-center gap-2 text-fire-orange">
              <Zap className="h-4 w-4" />
              Termina: {new Date(market.flash_end_time).toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {/* Price Overview - Only show for binary markets */}
      {market.market_type === "binary" || !market.market_type ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-chart-1/30 bg-chart-1/5">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">YES</p>
                <p className="text-3xl font-bold text-chart-1">{yesPercent}¢</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Implied Prob.</p>
                <p className="text-xl font-semibold text-foreground">{yesPercent}%</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-chart-2/30 bg-chart-2/5">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm font-medium text-muted-foreground">NO</p>
                <p className="text-3xl font-bold text-chart-2">{100 - yesPercent}¢</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Implied Prob.</p>
                <p className="text-xl font-semibold text-foreground">{100 - yesPercent}%</p>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {/* Trading Interface */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Only show chart and orderbook for binary markets */}
          {(market.market_type === "binary" || !market.market_type) && (
            <>
              <PriceChart marketId={marketId} yesPrice={market.yes_price} />
              <OrderBook marketId={marketId} />
            </>
          )}
          {/* Show ladder visualization for ladder markets */}
          {market.market_type === "ladder" && ladderOptions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Opciones de Escalera</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ladderOptions.map((option) => {
                    const totalProb = ladderOptions.reduce((sum, opt) => sum + opt.current_price, 0)
                    const pricePercent = totalProb > 0 ? (option.current_price / totalProb) * 100 : 0
                    return (
                      <div key={option.id} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium">{option.label}</span>
                          <span className="font-bold">{(option.current_price * 100).toFixed(1)}%</span>
                        </div>
                        <div className="flex h-2 overflow-hidden rounded-full bg-secondary">
                          <div
                            className="bg-electric-blue transition-all"
                            style={{ width: `${pricePercent}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          {renderTradingPanel()}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Market Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Volume</span>
                <span className="font-mono">${Number(market.total_volume).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Liquidity</span>
                <span className="font-mono">${Number(market.liquidity_usdc).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <span className="capitalize">{market.market_type || "binary"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created</span>
                <span>{new Date(market.created_at).toLocaleDateString()}</span>
              </div>
              {market.creator_address && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Creator</span>
                  <Link
                    href={`/creators/${market.creator_address}`}
                    className="font-mono text-xs hover:text-primary transition-colors"
                  >
                    {market.creator_address.slice(0, 6)}...{market.creator_address.slice(-4)}
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
