import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, Users, Flame } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"
import { formatUSDC } from "@/lib/trading/price-calculator"

interface MarketCardProps {
  market: MarketWithCategory
}

export function MarketCard({ market }: MarketCardProps) {
  const yesPercent = Math.round(market.yes_price * 100)
  const noPercent = 100 - yesPercent

  const resolutionDate = new Date(market.resolution_date)
  const now = new Date()
  const daysLeft = Math.ceil((resolutionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  const isHot = Number(market.total_volume) > 10000

  return (
    <Link href={`/markets/${market.id}`}>
      <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/50">
        <CardContent className="p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="line-clamp-2 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
              {market.title}
            </h3>
            <div className="flex items-center gap-2 shrink-0">
              {isHot && (
                <Badge className="bg-gradient-to-r from-primary to-fire-orange text-primary-foreground">
                  <Flame className="h-3 w-3 mr-1" />
                  Hot
                </Badge>
              )}
              {market.category_name && (
                <Badge variant="secondary" className="text-xs">
                  {market.category_name}
                </Badge>
              )}
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-bold text-neon-green">SÍ {yesPercent}%</span>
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
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                {formatUSDC(market.total_volume)}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {formatUSDC(market.liquidity_usdc)}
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
