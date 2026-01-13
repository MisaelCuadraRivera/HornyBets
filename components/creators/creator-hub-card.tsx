"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Target, Award, Flame } from "lucide-react"
import type { CreatorHub } from "@/lib/db/types"

interface CreatorHubCardProps {
  hub: CreatorHub & {
    total_markets?: number
    accuracy_rate?: number
    followers_count?: number
  }
}

export function CreatorHubCard({ hub }: CreatorHubCardProps) {
  const accuracyRate = hub.accuracy_rate || 0
  const isTopCreator = accuracyRate > 80 && Number(hub.total_volume) > 50000

  return (
    <Link href={`/creators/${hub.user?.wallet_address || ""}`}>
      <Card className="glass-card group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-primary/50">
        <CardContent className="p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0">
                {hub.user?.display_name?.slice(0, 2) || hub.user?.username?.slice(0, 2) || "C"}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {hub.hub_name}
                </h3>
                <p className="text-xs text-muted-foreground truncate">
                  {hub.user?.display_name || hub.user?.username || hub.user?.wallet_address?.slice(0, 8)}
                </p>
              </div>
            </div>
            {isTopCreator && (
              <Badge className="bg-gradient-to-r from-fire-orange to-primary text-primary-foreground">
                <Flame className="h-3 w-3 mr-1" />
                Top
              </Badge>
            )}
          </div>

          {hub.description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{hub.description}</p>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3" />
                Volumen
              </div>
              <p className="text-lg font-bold text-foreground">
                ${Number(hub.total_volume || 0).toLocaleString()}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Target className="h-3 w-3" />
                Precisión
              </div>
              <p className={`text-lg font-bold ${accuracyRate >= 70 ? "text-neon-green" : "text-foreground"}`}>
                {accuracyRate.toFixed(0)}%
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Award className="h-3 w-3" />
                Mercados
              </div>
              <p className="text-lg font-bold text-foreground">{hub.total_markets || 0}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                Seguidores
              </div>
              <p className="text-lg font-bold text-foreground">{hub.followers_count || 0}</p>
            </div>
          </div>

          <Badge variant="outline" className="w-full justify-center text-xs">
            Ver Hub Completo
          </Badge>
        </CardContent>
      </Card>
    </Link>
  )
}
