"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, TrendingDown, Flame, Swords } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"

interface SentimentBattleCardProps {
  market: MarketWithCategory & {
    price_difference?: number
    yes_volume?: number
    no_volume?: number
  }
}

export function SentimentBattleCard({ market }: SentimentBattleCardProps) {
  const yesPercent = Math.round(market.yes_price * 100)
  const noPercent = 100 - yesPercent
  const battleIntensity = market.price_difference ? (1 - market.price_difference) * 100 : 50

  const resolutionDate = new Date(market.resolution_date)
  const now = new Date()
  const daysLeft = Math.ceil((resolutionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  const isHot = Number(market.total_volume) > 10000
  const isIntense = battleIntensity > 70 // Close prices = intense battle

  // Extract narratives from description if possible
  const yesNarrativeMatch = market.description?.match(/Narrativa SÍ:\s*(.+)/i)
  const noNarrativeMatch = market.description?.match(/Narrativa NO:\s*(.+)/i)

  return (
    <Link href={`/markets/${market.id}`}>
      <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/50">
        <CardContent className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Swords className="h-4 w-4 text-primary shrink-0" />
              <h3 className="line-clamp-2 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                {market.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {isHot && (
                <Badge className="bg-gradient-to-r from-primary to-fire-orange text-primary-foreground">
                  <Flame className="h-3 w-3 mr-1" />
                  Hot
                </Badge>
              )}
              {isIntense && (
                <Badge variant="outline" className="text-xs border-primary text-primary animate-pulse">
                  🔥 Intenso
                </Badge>
              )}
              <Badge variant="outline" className="text-xs border-primary text-primary">
                Batalla
              </Badge>
            </div>
          </div>

          {/* Narratives */}
          {(yesNarrativeMatch || noNarrativeMatch) && (
            <div className="mb-4 space-y-2 rounded-lg bg-secondary/50 p-3">
              {yesNarrativeMatch && (
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-3 w-3 text-neon-green shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground line-clamp-1">{yesNarrativeMatch[1]}</p>
                </div>
              )}
              {noNarrativeMatch && (
                <div className="flex items-start gap-2">
                  <TrendingDown className="h-3 w-3 text-destructive shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground line-clamp-1">{noNarrativeMatch[1]}</p>
                </div>
              )}
            </div>
          )}

          {/* Battle Visualization */}
          <div className="mb-4">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-bold text-neon-green">SÍ {yesPercent}%</span>
              <span className="text-xs text-muted-foreground">vs</span>
              <span className="font-bold text-destructive">NO {noPercent}%</span>
            </div>
            <div className="flex h-3 overflow-hidden rounded-full bg-secondary">
              <div
                className="bg-gradient-to-r from-neon-green to-neon-green/70 transition-all"
                style={{ width: `${yesPercent}%` }}
              />
              <div
                className="bg-gradient-to-r from-destructive/70 to-destructive transition-all"
                style={{ width: `${noPercent}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>Intensidad: {Math.round(battleIntensity)}%</span>
              <span>
                ${market.yes_volume?.toLocaleString() || "0"} vs ${market.no_volume?.toLocaleString() || "0"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                ${Number(market.total_volume).toLocaleString()}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {daysLeft > 0 ? `${daysLeft}d restantes` : "Terminado"}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
