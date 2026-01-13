"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Link2, Layers, Flame } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"

interface ParleyCardProps {
  market: MarketWithCategory & { component_count?: number }
}

export function ParleyCard({ market }: ParleyCardProps) {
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
              <Link2 className="h-4 w-4 text-primary shrink-0" />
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
              <Badge variant="outline" className="text-xs border-primary text-primary">
                <Layers className="h-3 w-3 mr-1" />
                Parley {market.component_count || 0}
              </Badge>
            </div>
          </div>

          <div className="mb-4 rounded-lg bg-primary/10 border border-primary/20 p-3">
            <p className="text-xs text-muted-foreground mb-1">
              Combinación de {market.component_count || 0} mercados
            </p>
            <p className="text-xs text-muted-foreground">
              Todos deben resolverse correctamente para ganar
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-primary" />
                {market.component_count || 0} mercados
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
