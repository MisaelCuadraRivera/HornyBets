"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Users, Target, Swords } from "lucide-react"
import type { PredictionBattle, MarketWithCategory } from "@/lib/db/types"
import Link from "next/link"

interface TraderVsCrowdCardProps {
  battle: PredictionBattle & { market?: MarketWithCategory }
  showMarket?: boolean
}

export function TraderVsCrowdCard({ battle, showMarket = true }: TraderVsCrowdCardProps) {
  const challengerPercent = Math.round(battle.challenger_prediction * 100)
  const crowdPercent = battle.crowd_prediction
    ? Math.round(battle.crowd_prediction * 100)
    : null

  const difference = crowdPercent
    ? Math.abs(challengerPercent - crowdPercent)
    : 0

  const isResolved = battle.challenger_won !== null
  const challengerWon = battle.challenger_won === true

  return (
    <Card className="glass-card hover:border-primary/50 transition-all">
      <CardContent className="p-5">
        {showMarket && battle.market && (
          <div className="mb-4">
            <Link href={`/markets/${battle.market.id}`}>
              <h4 className="font-semibold text-foreground hover:text-primary transition-colors mb-1">
                {battle.market.title}
              </h4>
            </Link>
            <Badge variant="secondary" className="text-xs">
              {battle.market.category_name}
            </Badge>
          </div>
        )}

        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0">
            {battle.challenger_display_name?.slice(0, 2) || battle.challenger_address?.slice(2, 4) || "T"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">
              {battle.challenger_display_name || battle.challenger_username || "Trader"}
            </p>
            <p className="text-xs text-muted-foreground">
              {battle.challenger_address?.slice(0, 6)}...{battle.challenger_address?.slice(-4)}
            </p>
          </div>
          <Badge variant="outline" className="border-primary text-primary">
            <Swords className="h-3 w-3 mr-1" />
            Desafía
          </Badge>
        </div>

        {/* Battle Comparison */}
        <div className="space-y-3 mb-4">
          {/* Challenger Prediction */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-primary font-medium">
                <Target className="h-3 w-3" />
                Trader dice:
              </span>
              <span className="font-bold text-primary">{challengerPercent}%</span>
            </div>
            <Progress value={challengerPercent} className="h-2" />
          </div>

          {/* Crowd Prediction */}
          {crowdPercent !== null && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-3 w-3" />
                  Mercado dice:
                </span>
                <span className="font-bold text-muted-foreground">{crowdPercent}%</span>
              </div>
              <Progress value={crowdPercent} className="h-2 bg-secondary" />
            </div>
          )}

          {/* Difference */}
          {crowdPercent !== null && (
            <div className="text-center">
              <Badge variant="outline" className="text-xs">
                Diferencia: {difference} puntos porcentuales
              </Badge>
            </div>
          )}
        </div>

        {/* Result */}
        {isResolved && (
          <div
            className={`rounded-lg p-3 mb-4 ${
              challengerWon
                ? "bg-neon-green/10 border border-neon-green/20"
                : "bg-destructive/10 border border-destructive/20"
            }`}
          >
            <div className="flex items-center gap-2">
              {challengerWon ? (
                <>
                  <TrendingUp className="h-4 w-4 text-neon-green" />
                  <span className="text-sm font-medium text-neon-green">¡El trader ganó!</span>
                </>
              ) : (
                <>
                  <TrendingDown className="h-4 w-4 text-destructive" />
                  <span className="text-sm font-medium text-destructive">El mercado ganó</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {battle.market && (
            <Link href={`/markets/${battle.market.id}`} className="flex-1">
              <Button variant="outline" className="w-full neon-border bg-transparent">
                Ver Mercado
              </Button>
            </Link>
          )}
          {!isResolved && (
            <Button className="flex-1 bg-gradient-to-r from-primary to-fire-orange">
              Apostar Contra
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
