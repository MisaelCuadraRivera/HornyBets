"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Clock, Calendar, ArrowRight, Medal, Flame, Star, Crown } from "lucide-react"
import Link from "next/link"

const mockLeagues = [
  {
    id: "1",
    name: "Liga Crypto Semanal",
    description: "7 días de predicciones crypto. Los mejores 10 se llevan el pozo.",
    prize_pool: 25000,
    entry_fee: 50,
    participants: 487,
    max_participants: 500,
    start_date: "2026-01-13",
    end_date: "2026-01-20",
    status: "active" as const,
    markets_count: 12,
    banner_color: "from-primary to-fire-orange",
  },
  {
    id: "2",
    name: "Super Bowl Predictions",
    description: "Predice todo sobre el Super Bowl. Desde el ganador hasta el MVP.",
    prize_pool: 100000,
    entry_fee: 100,
    participants: 1234,
    max_participants: 2000,
    start_date: "2026-01-20",
    end_date: "2026-02-10",
    status: "upcoming" as const,
    markets_count: 25,
    banner_color: "from-neon-green to-electric-blue",
  },
  {
    id: "3",
    name: "Tech Earnings Q1",
    description: "¿Quién superará expectativas? Apple, Google, Meta, Amazon...",
    prize_pool: 50000,
    entry_fee: 75,
    participants: 892,
    max_participants: 1000,
    start_date: "2026-01-25",
    end_date: "2026-02-15",
    status: "upcoming" as const,
    markets_count: 20,
    banner_color: "from-electric-blue to-primary",
  },
]

const leagueLeaderboard = [
  { rank: 1, name: "CryptoKing", points: 2450, correct: 18, total: 20, prize: "$7,500" },
  { rank: 2, name: "WhaleAlert", points: 2380, correct: 17, total: 20, prize: "$5,000" },
  { rank: 3, name: "MaxProfit", points: 2290, correct: 17, total: 20, prize: "$2,500" },
  { rank: 4, name: "DeFiDegen", points: 2150, correct: 16, total: 20, prize: "$1,500" },
  { rank: 5, name: "PredictorPro", points: 2080, correct: 15, total: 20, prize: "$1,000" },
  { rank: 6, name: "BullishBob", points: 1950, correct: 15, total: 20, prize: "$750" },
  { rank: 7, name: "BearHunter", points: 1890, correct: 14, total: 20, prize: "$500" },
  { rank: 8, name: "MoonShot", points: 1820, correct: 14, total: 20, prize: "$250" },
]

export default function LeaguesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-neon-green to-electric-blue">
              <Trophy className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Ligas de Predicción</h1>
              <p className="text-muted-foreground">Compite contra otros. Sube en el ranking. Gana premios.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">$175K</p>
              <p className="text-xs text-muted-foreground">Total en Premios</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">3</p>
              <p className="text-xs text-muted-foreground">Ligas Activas</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">2.6K</p>
              <p className="text-xs text-muted-foreground">Participantes</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">57</p>
              <p className="text-xs text-muted-foreground">Mercados en Ligas</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="activas" className="w-full">
          <TabsList className="bg-secondary/50 p-1 mb-6">
            <TabsTrigger value="activas">Activas</TabsTrigger>
            <TabsTrigger value="proximas">Próximas</TabsTrigger>
            <TabsTrigger value="finalizadas">Finalizadas</TabsTrigger>
            <TabsTrigger value="mis-ligas">Mis Ligas</TabsTrigger>
          </TabsList>

          <TabsContent value="activas" className="space-y-6">
            {/* Featured Active League */}
            <Card className="neon-border overflow-hidden">
              <div className={`h-32 bg-gradient-to-r ${mockLeagues[0].banner_color} relative`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 left-6">
                  <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 mb-2">
                    <Flame className="h-3 w-3 mr-1" /> EN VIVO
                  </Badge>
                  <h2 className="text-2xl font-bold text-white">{mockLeagues[0].name}</h2>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                    <Clock className="h-4 w-4 text-white" />
                    <span className="text-sm text-white font-medium">5d 12h restantes</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-muted-foreground mb-4">{mockLeagues[0].description}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Pozo de Premios</p>
                        <p className="text-xl font-bold text-neon-green">
                          ${mockLeagues[0].prize_pool.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Entry Fee</p>
                        <p className="text-xl font-bold text-foreground">${mockLeagues[0].entry_fee}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Participantes</span>
                        <span className="font-medium">
                          {mockLeagues[0].participants}/{mockLeagues[0].max_participants}
                        </span>
                      </div>
                      <Progress
                        value={(mockLeagues[0].participants / mockLeagues[0].max_participants) * 100}
                        className="h-2"
                      />
                    </div>
                  </div>

                  {/* Mini Leaderboard */}
                  <div className="bg-secondary/30 rounded-xl p-4">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Crown className="h-4 w-4 text-fire-orange" /> Top 5
                    </h4>
                    <div className="space-y-2">
                      {leagueLeaderboard.slice(0, 5).map((player) => (
                        <div key={player.rank} className="flex items-center gap-3 text-sm">
                          <span
                            className={`font-bold w-5 ${
                              player.rank === 1
                                ? "text-fire-orange"
                                : player.rank === 2
                                  ? "text-muted-foreground"
                                  : player.rank === 3
                                    ? "text-amber-600"
                                    : "text-muted-foreground"
                            }`}
                          >
                            {player.rank}
                          </span>
                          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-[10px] font-bold">
                            {player.name.slice(0, 2)}
                          </div>
                          <span className="flex-1 font-medium text-foreground truncate">{player.name}</span>
                          <span className="text-muted-foreground">{player.points} pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <Link href={`/ligas/${mockLeagues[0].id}`} className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-primary to-fire-orange">
                      Ver Liga Completa
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                  <Button variant="outline" className="neon-border bg-transparent">
                    <Users className="h-4 w-4 mr-2" />
                    Unirme
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proximas" className="space-y-4">
            {mockLeagues
              .filter((l) => l.status === "upcoming")
              .map((league) => (
                <Card key={league.id} className="glass-card hover:bg-secondary/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      <div
                        className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${league.banner_color} flex items-center justify-center shrink-0`}
                      >
                        <Trophy className="h-10 w-10 text-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-foreground">{league.name}</h3>
                          <Badge variant="outline" className="border-electric-blue text-electric-blue text-xs">
                            Próximamente
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{league.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            Inicia: {new Date(league.start_date).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1 text-neon-green">
                            <Trophy className="h-4 w-4" />${league.prize_pool.toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            {league.participants}/{league.max_participants}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 shrink-0">
                        <Button className="bg-gradient-to-r from-electric-blue to-primary">Reservar Lugar</Button>
                        <p className="text-xs text-center text-muted-foreground">Entry: ${league.entry_fee}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="finalizadas">
            <div className="text-center py-12 text-muted-foreground">
              <Medal className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Las ligas finalizadas aparecerán aquí</p>
            </div>
          </TabsContent>

          <TabsContent value="mis-ligas">
            <div className="text-center py-12 text-muted-foreground">
              <Star className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Conecta tu wallet para ver tus ligas</p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Full Leaderboard */}
        <Card className="glass-card mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-fire-orange" />
              Leaderboard - Liga Crypto Semanal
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
                  {leagueLeaderboard.map((player) => (
                    <tr key={player.rank} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          {player.rank <= 3 ? (
                            <Medal
                              className={`h-5 w-5 ${
                                player.rank === 1
                                  ? "text-fire-orange"
                                  : player.rank === 2
                                    ? "text-gray-400"
                                    : "text-amber-600"
                              }`}
                            />
                          ) : (
                            <span className="text-muted-foreground w-5 text-center">{player.rank}</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-xs font-bold">
                            {player.name.slice(0, 2)}
                          </div>
                          <span className="font-medium text-foreground">{player.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right font-bold text-foreground">
                        {player.points.toLocaleString()}
                      </td>
                      <td className="py-3 px-2 text-right">
                        <span className="text-neon-green">{player.correct}</span>
                        <span className="text-muted-foreground">/{player.total}</span>
                      </td>
                      <td className="py-3 px-2 text-right font-medium text-neon-green">{player.prize}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
