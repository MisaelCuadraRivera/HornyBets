"use client"

import { Header } from "@/components/layout/header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, TrendingUp, DollarSign, Award, Medal, Crown, Star } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

interface RankingUser {
  rank: number
  user_id: string
  wallet_address: string
  username: string | null
  display_name: string | null
  avatar_url: string | null
  score: number
  total_profit: number
  win_rate: number
  total_trades: number
  reputation_score: number
}

export default function RankingPage() {
  const [rankings, setRankings] = useState<RankingUser[]>([])
  const [loading, setLoading] = useState(true)
  const [type, setType] = useState<"profit" | "win_rate" | "volume" | "reputation">("profit")
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly" | "all_time">("all_time")

  useEffect(() => {
    fetchRankings()
  }, [type, period])

  const fetchRankings = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/rankings?type=${type}&period=${period}&limit=100`)
      const data = await res.json()
      setRankings(data.rankings || [])
    } catch (error) {
      console.error("Error fetching rankings:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-fire-orange" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />
    return <span className="text-muted-foreground w-5 text-center">{rank}</span>
  }

  const formatScore = (score: number) => {
    if (type === "profit" || type === "volume") {
      return `$${score.toLocaleString()}`
    }
    if (type === "win_rate") {
      return `${score.toFixed(1)}%`
    }
    return score.toLocaleString()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fire-orange to-primary">
              <Trophy className="h-7 w-7 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Rankings Globales</h1>
              <p className="text-muted-foreground">Los mejores traders de HornyBets</p>
            </div>
          </div>
        </div>

        {/* Period Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["all_time", "monthly", "weekly", "daily"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors shrink-0 ${
                period === p
                  ? "bg-gradient-to-r from-primary to-fire-orange text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {p === "all_time"
                ? "Todo el Tiempo"
                : p === "monthly"
                  ? "Este Mes"
                  : p === "weekly"
                    ? "Esta Semana"
                    : "Hoy"}
            </button>
          ))}
        </div>

        {/* Type Tabs */}
        <Tabs value={type} onValueChange={(v) => setType(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="profit" className="flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Profit
            </TabsTrigger>
            <TabsTrigger value="win_rate" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Win Rate
            </TabsTrigger>
            <TabsTrigger value="volume" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Volumen
            </TabsTrigger>
            <TabsTrigger value="reputation" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Reputación
            </TabsTrigger>
          </TabsList>

          <TabsContent value={type} className="mt-0">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              </div>
            ) : rankings.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12 text-muted-foreground">
                  <Trophy className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay rankings disponibles</p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Rank</th>
                          <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Trader</th>
                          <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">
                            {type === "profit"
                              ? "Profit"
                              : type === "win_rate"
                                ? "Win Rate"
                                : type === "volume"
                                  ? "Volumen"
                                  : "Reputación"}
                          </th>
                          <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Trades</th>
                          <th className="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Win Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rankings.map((user) => (
                          <tr
                            key={user.user_id}
                            className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-2">
                                {getRankIcon(user.rank)}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Link
                                href={`/perfil/${user.username || user.wallet_address}`}
                                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                              >
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0">
                                  {user.display_name?.slice(0, 2) ||
                                    user.username?.slice(0, 2) ||
                                    user.wallet_address.slice(2, 4).toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-medium text-foreground">
                                    {user.display_name || user.username || `${user.wallet_address.slice(0, 6)}...`}
                                  </p>
                                  {user.username && (
                                    <p className="text-xs text-muted-foreground">@{user.username}</p>
                                  )}
                                </div>
                              </Link>
                            </td>
                            <td className="py-4 px-4 text-right">
                              <p
                                className={`font-bold ${
                                  type === "profit" && user.score > 0
                                    ? "text-neon-green"
                                    : type === "win_rate" && user.score > 70
                                      ? "text-neon-green"
                                      : "text-foreground"
                                }`}
                              >
                                {formatScore(user.score)}
                              </p>
                            </td>
                            <td className="py-4 px-4 text-right text-muted-foreground">
                              {user.total_trades.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Badge
                                variant="outline"
                                className={
                                  user.win_rate >= 80
                                    ? "border-neon-green text-neon-green"
                                    : user.win_rate >= 60
                                      ? "border-fire-orange text-fire-orange"
                                      : ""
                                }
                              >
                                {user.win_rate.toFixed(1)}%
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
