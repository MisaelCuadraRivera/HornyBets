"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, Layers, Flame } from "lucide-react"
import type { MarketWithCategory, LadderOption } from "@/lib/db/types"

interface LadderMarketCardProps {
  market: MarketWithCategory
  ladderOptions?: LadderOption[]
}

export function LadderMarketCard({ market, ladderOptions = [] }: LadderMarketCardProps) {
  const resolutionDate = new Date(market.resolution_date)
  const now = new Date()
  const daysLeft = Math.ceil((resolutionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  const isHot = Number(market.total_volume) > 10000
  const sortedOptions = [...ladderOptions].sort((a, b) => a.sort_order - b.sort_order)

  // Calcular probabilidad total (suma de precios)
  const totalProbability = sortedOptions.reduce((sum, opt) => sum + opt.current_price, 0)
  const maxPrice = Math.max(...sortedOptions.map((o) => o.current_price), 0)

  return (
    <Link href={`/markets/${market.id}`}>
      <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/50">
        <CardContent className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-electric-blue shrink-0" />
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
              <Badge variant="outline" className="text-xs border-electric-blue text-electric-blue">
                Escalera
              </Badge>
              {market.category_name && (
                <Badge variant="secondary" className="text-xs">
                  {market.category_name}
                </Badge>
              )}
            </div>
          </div>

          {/* Ladder Options Preview */}
          {sortedOptions.length > 0 ? (
            <div className="mb-4 space-y-2">
              {sortedOptions.slice(0, 3).map((option, idx) => {
                const pricePercent = (option.current_price / totalProbability) * 100
                const isTop = option.current_price === maxPrice

                return (
                  <div key={option.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-medium ${isTop ? "text-electric-blue" : "text-muted-foreground"}`}>
                        {option.label}
                      </span>
                      <span className={`font-bold ${isTop ? "text-electric-blue" : "text-muted-foreground"}`}>
                        {(option.current_price * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={`transition-all ${isTop ? "bg-electric-blue" : "bg-secondary"}`}
                        style={{ width: `${pricePercent}%` }}
                      />
                    </div>
                  </div>
                )
              })}
              {sortedOptions.length > 3 && (
                <p className="text-xs text-muted-foreground text-center">
                  +{sortedOptions.length - 3} opciones más
                </p>
              )}
            </div>
          ) : (
            <div className="mb-4 rounded-lg bg-secondary/50 p-3 text-center text-sm text-muted-foreground">
              Sin opciones configuradas
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                ${Number(market.total_volume).toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-electric-blue" />
                {sortedOptions.length} rangos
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
