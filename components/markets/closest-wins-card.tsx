"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, Target, Flame, Users } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"

interface ClosestWinsCardProps {
  market: MarketWithCategory
  ticketCount?: number
  closestPrediction?: number
}

export function ClosestWinsCard({ market, ticketCount = 0, closestPrediction }: ClosestWinsCardProps) {
  const resolutionDate = new Date(market.resolution_date)
  const now = new Date()
  const daysLeft = Math.ceil((resolutionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  const isHot = Number(market.total_volume) > 10000

  return (
    <Link href={`/markets/${market.id}`}>
      <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/50">
        <CardContent className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-fire-orange shrink-0" />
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
              <Badge variant="outline" className="text-xs border-fire-orange text-fire-orange">
                Closest Wins
              </Badge>
              {market.category_name && (
                <Badge variant="secondary" className="text-xs">
                  {market.category_name}
                </Badge>
              )}
            </div>
          </div>

          {/* Closest Wins Info */}
          <div className="mb-4 rounded-lg bg-fire-orange/10 border border-fire-orange/20 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-fire-orange">El más cercano gana todo</span>
              <Badge className="bg-fire-orange/20 text-fire-orange border-0 text-xs">
                {ticketCount} tickets
              </Badge>
            </div>
            {closestPrediction !== undefined && (
              <div className="text-sm">
                <span className="text-muted-foreground">Predicción más cercana: </span>
                <span className="font-bold text-fire-orange">{closestPrediction.toLocaleString()}</span>
              </div>
            )}
            <p className="text-xs text-muted-foreground mt-2">
              Compra un ticket con tu predicción. El más cercano al resultado real gana el pozo completo.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                ${Number(market.total_volume).toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {ticketCount} participantes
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
