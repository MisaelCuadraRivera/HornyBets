"use client"

import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Clock, Calendar, Crown, Medal, ArrowRight, Flame } from "lucide-react"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import type { League, LeagueParticipant } from "@/lib/db/types"

export default function LeagueDetailPage() {
  const params = useParams()
  const leagueId = params.id as string
  const [league, setLeague] = useState<League | null>(null)
  const [leaderboard, setLeaderboard] = useState<LeagueParticipant[]>([])
  const [loading, setLoading] = useState(true)
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    fetchLeague()
    fetchLeaderboard()
  }, [leagueId])

  const fetchLeague = async () => {
    try {
      const res = await fetch(`/api/leagues?id=${leagueId}`)
      const data = await res.json()
      if (data.leagues && data.leagues.length > 0) {
        setLeague(data.leagues[0])
      }
    } catch (error) {
      console.error("Error fetching league:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      const res = await fetch(`/api/leagues/${leagueId}/leaderboard`)
      const data = await res.json()
      setLeaderboard(data.leaderboard || [])
    } catch (error) {
      console.error("Error fetching leaderboard:", error)
    }
  }

  const handleJoin = async () => {
    // TODO: Implement join logic with wallet
    setJoined(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          </div>
        </main>
      </div>
    )
  }

  if (!league) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="text-center py-12">
              <Trophy className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
              <p className="text-muted-foreground">Liga no encontrada</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const startDate = new Date(league.start_date)
  const endDate = new Date(league.end_date)
  const now = new Date()
  const isActive = now >= startDate && now <= endDate
  const isUpcoming = now < startDate
  const daysRemaining = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* League Header */}
        <div className="mb-8">
          <div className={`h-48 rounded-2xl bg-gradient-to-r from-primary to-fire-orange relative overflow-hidden mb-6`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative h-full flex items-end p-6">
              <div>
                <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 mb-3">
                  {isActive ? "EN VIVO" : isUpcoming ? "PRÓXIMAMENTE" : "FINALIZADA"}
                </Badge>
                <h1 className="text-3xl font-bold text-white mb-2">{league.name}</h1>
                {league.description && <p className="text-white/90 max-w-2xl">{league.description}</p>}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-4">
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-fire-orange">${Number(league.prize_pool).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Pozo de Premios</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gradient">
                  {league.participants_count || 0}/{league.max_participants}
                </p>
                <p className="text-xs text-muted-foreground">Participantes</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gradient">
                  {isActive || isUpcoming ? `${daysRemaining}d` : "Finalizada"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isActive ? "Restantes" : isUpcoming ? "Para iniciar" : "Finalizada"}
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gradient">${Number(league.entry_fee)}</p>
                <p className="text-xs text-muted-foreground">Entry Fee</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Join Section */}
        {isUpcoming && !joined && (
          <Card className="neon-border mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Únete a esta liga</h3>
                  <p className="text-sm text-muted-foreground">
                    Inicia el {startDate.toLocaleDateString()}. Compite por ${Number(league.prize_pool).toLocaleString()} en premios.
                  </p>
                </div>
                <Button onClick={handleJoin} className="bg-gradient-to-r from-primary to-fire-orange">
                  Unirme - ${Number(league.entry_fee)}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-fire-orange" />
              Leaderboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Rank</th>
                    <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Trader</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Puntos</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Aciertos</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Premio</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-muted-foreground">
                        Aún no hay participantes
                      </td>
                    </tr>
                  ) : (
                    leaderboard.map((participant, idx) => {
                      const rank = idx + 1
                      const prizeShare =
                        rank <= 10 ? (Number(league.prize_pool) * (0.3 / rank)) : 0 // Top 10 get prizes

                      return (
                        <tr key={participant.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="py-3 px-2">
                            {rank === 1 ? (
                              <Crown className="h-5 w-5 text-fire-orange" />
                            ) : rank === 2 ? (
                              <Medal className="h-5 w-5 text-gray-400" />
                            ) : rank === 3 ? (
                              <Medal className="h-5 w-5 text-amber-600" />
                            ) : (
                              <span className="text-muted-foreground">{rank}</span>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            <Link
                              href={`/perfil/${participant.user?.username || participant.user?.wallet_address}`}
                              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                            >
                              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-xs font-bold">
                                {participant.user?.display_name?.slice(0, 2) ||
                                  participant.user?.username?.slice(0, 2) ||
                                  "U"}
                              </div>
                              <span className="font-medium text-foreground">
                                {participant.user?.display_name || participant.user?.username || "Usuario"}
                              </span>
                            </Link>
                          </td>
                          <td className="py-3 px-2 text-right font-bold text-foreground">
                            {Number(participant.total_points).toLocaleString()}
                          </td>
                          <td className="py-3 px-2 text-right">
                            <span className="text-neon-green">{participant.correct_predictions}</span>
                            <span className="text-muted-foreground">/{participant.total_predictions}</span>
                          </td>
                          <td className="py-3 px-2 text-right font-medium text-neon-green">
                            {prizeShare > 0 ? `$${prizeShare.toLocaleString()}` : "-"}
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
