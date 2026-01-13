"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Grid3x3, Flame } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"

interface MultiOutcomeCardProps {
  market: MarketWithCategory & { outcome_count?: number }
}

export function MultiOutcomeCard({ market }: MultiOutcomeCardProps) {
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
              <Grid3x3 className="h-4 w-4 text-electric-blue shrink-0" />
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
                Multi-Opción
              </Badge>
            </div>
          </div>

          <div className="mb-4 rounded-lg bg-electric-blue/10 border border-electric-blue/20 p-3">
            <p className="text-xs text-muted-foreground mb-1">
              {market.outcome_count || 3}+ opciones disponibles
            </p>
            <p className="text-xs text-muted-foreground">
              Más allá de SÍ/NO - múltiples resultados posibles
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Grid3x3 className="h-3.5 w-3.5 text-electric-blue" />
                {market.outcome_count || 3} opciones
              </span>
              <span className="flex items-center gap-1">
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
