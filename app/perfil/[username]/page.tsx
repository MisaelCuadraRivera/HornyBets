"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, TrendingUp, Calendar, Heart, MessageCircle, Repeat2, Copy, Check, Swords, Star } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock profile data
const mockProfile = {
  display_name: "CryptoRey",
  username: "cryptorey",
  bio: "Full-time degen. Especialista en crypto y tech predictions. 3x ganador de ligas semanales. No financial advice, solo vibes.",
  wallet_address: "0x1234...5678",
  is_verified: true,
  is_creator: true,
  total_profit: 187234,
  win_rate: 92,
  total_trades: 1247,
  reputation_score: 4850,
  followers_count: 12345,
  following_count: 234,
  joined_date: "2024-03-15",
}

const mockPosts = [
  {
    id: "1",
    content:
      "ETH va a romper los $4k esta semana. La liquidez en el order book está muy thin arriba de $3.8k. All in en SÍ al 62%.",
    market: { title: "¿ETH superará $4,000 esta semana?", yes_price: 0.62 },
    position_side: "YES" as const,
    likes_count: 247,
    comments_count: 34,
    reposts_count: 12,
    created_at: "hace 2h",
  },
  {
    id: "2",
    content:
      "Acabo de cerrar una posición brutal en el mercado de Apple. +$2,340 en 3 días. La tesis era simple: earnings siempre superan expectativas.",
    market: null,
    position_side: null,
    likes_count: 189,
    comments_count: 45,
    reposts_count: 23,
    created_at: "hace 1d",
  },
]

const mockBattles = [
  {
    id: "1",
    market_title: "¿BTC supera $95K en enero?",
    my_prediction: 0.75,
    crowd_prediction: 0.62,
    status: "pending",
    stake: 500,
  },
  {
    id: "2",
    market_title: "¿La Fed baja tasas?",
    my_prediction: 0.25,
    crowd_prediction: 0.34,
    status: "won",
    stake: 300,
    result: true,
  },
]

export default function ProfilePage() {
  const params = useParams()
  const [isFollowing, setIsFollowing] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyAddress = () => {
    navigator.clipboard.writeText("0x1234567890abcdef1234567890abcdef12345678")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative mb-8">
          {/* Banner */}
          <div className="h-32 rounded-xl bg-gradient-to-r from-primary to-fire-orange" />

          {/* Avatar & Info */}
          <div className="px-4 sm:px-6">
            <div className="-mt-16 flex flex-col sm:flex-row sm:items-end sm:gap-6">
              <div className="h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-4xl font-bold text-foreground border-4 border-background">
                CR
              </div>
              <div className="mt-4 sm:mt-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground">{mockProfile.display_name}</h1>
                  {mockProfile.is_verified && <Badge className="bg-primary/20 text-primary border-0">Verificado</Badge>}
                  {mockProfile.is_creator && (
                    <Badge className="bg-fire-orange/20 text-fire-orange border-0">Creator</Badge>
                  )}
                </div>
                <p className="text-muted-foreground">@{mockProfile.username}</p>
              </div>
              <div className="mt-4 sm:mt-0 flex gap-2">
                <Button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={
                    isFollowing
                      ? "bg-transparent border border-primary text-primary hover:bg-primary/10"
                      : "bg-gradient-to-r from-primary to-fire-orange"
                  }
                >
                  {isFollowing ? "Siguiendo" : "Seguir"}
                </Button>
                <Button variant="outline" className="neon-border bg-transparent" onClick={copyAddress}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Bio */}
            <p className="mt-4 text-foreground max-w-2xl">{mockProfile.bio}</p>

            {/* Stats */}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="text-muted-foreground">
                <Calendar className="h-4 w-4 inline mr-1" />
                Se unió en{" "}
                {new Date(mockProfile.joined_date).toLocaleDateString("es", { month: "long", year: "numeric" })}
              </span>
              <Link href={`/perfil/${mockProfile.username}/siguiendo`} className="hover:text-primary">
                <strong className="text-foreground">{mockProfile.following_count}</strong>{" "}
                <span className="text-muted-foreground">Siguiendo</span>
              </Link>
              <Link href={`/perfil/${mockProfile.username}/seguidores`} className="hover:text-primary">
                <strong className="text-foreground">{mockProfile.followers_count.toLocaleString()}</strong>{" "}
                <span className="text-muted-foreground">Seguidores</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Trading Stats */}
        <div className="grid gap-4 sm:grid-cols-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-neon-green">+${mockProfile.total_profit.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Profit Total</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">{mockProfile.win_rate}%</p>
              <p className="text-xs text-muted-foreground">Win Rate</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">{mockProfile.total_trades.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Trades</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-fire-orange">{mockProfile.reputation_score}</p>
              <p className="text-xs text-muted-foreground">Reputación</p>
            </CardContent>
          </Card>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full bg-secondary/50 p-1">
            <TabsTrigger value="posts" className="flex-1">
              Posts
            </TabsTrigger>
            <TabsTrigger value="batallas" className="flex-1">
              Batallas
            </TabsTrigger>
            <TabsTrigger value="posiciones" className="flex-1">
              Posiciones
            </TabsTrigger>
            <TabsTrigger value="logros" className="flex-1">
              Logros
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-6 space-y-4">
            {mockPosts.map((post) => (
              <Card key={post.id} className="glass-card">
                <CardContent className="p-4">
                  <p className="text-foreground mb-3">{post.content}</p>

                  {post.market && (
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">{post.market.title}</span>
                        <Badge
                          className={
                            post.position_side === "YES"
                              ? "bg-neon-green/20 text-neon-green"
                              : "bg-destructive/20 text-destructive"
                          }
                        >
                          <TrendingUp className="h-3 w-3 mr-1" /> {post.position_side}
                        </Badge>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <button className="flex items-center gap-1 hover:text-primary transition-colors">
                      <Heart className="h-4 w-4" />
                      {post.likes_count}
                    </button>
                    <button className="flex items-center gap-1 hover:text-electric-blue transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      {post.comments_count}
                    </button>
                    <button className="flex items-center gap-1 hover:text-neon-green transition-colors">
                      <Repeat2 className="h-4 w-4" />
                      {post.reposts_count}
                    </button>
                    <span className="ml-auto">{post.created_at}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="batallas" className="mt-6 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Swords className="h-5 w-5 text-fire-orange" />
                Trader vs Crowd
              </h3>
              <Button size="sm" className="bg-gradient-to-r from-fire-orange to-primary">
                Nueva Batalla
              </Button>
            </div>

            {mockBattles.map((battle) => (
              <Card key={battle.id} className="glass-card">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">{battle.market_title}</h4>
                    <Badge
                      className={
                        battle.status === "won"
                          ? "bg-neon-green/20 text-neon-green"
                          : battle.status === "lost"
                            ? "bg-destructive/20 text-destructive"
                            : "bg-fire-orange/20 text-fire-orange"
                      }
                    >
                      {battle.status === "won" ? "Ganada" : battle.status === "lost" ? "Perdida" : "En curso"}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-center">
                      <p className="text-xs text-muted-foreground mb-1">Mi Predicción</p>
                      <p className="text-xl font-bold text-primary">{(battle.my_prediction * 100).toFixed(0)}%</p>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-xs text-muted-foreground mb-1">Crowd</p>
                      <p className="text-xl font-bold text-foreground">{(battle.crowd_prediction * 100).toFixed(0)}%</p>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mt-3 text-center">Stake: ${battle.stake}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="posiciones" className="mt-6">
            <div className="text-center py-12 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Las posiciones de este usuario son privadas</p>
            </div>
          </TabsContent>

          <TabsContent value="logros" className="mt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="glass-card border-fire-orange/30">
                <CardContent className="p-4 text-center">
                  <Trophy className="h-8 w-8 mx-auto mb-2 text-fire-orange" />
                  <h4 className="font-semibold text-foreground">3x Campeón</h4>
                  <p className="text-xs text-muted-foreground">Ligas Semanales</p>
                </CardContent>
              </Card>
              <Card className="glass-card border-neon-green/30">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 text-neon-green" />
                  <h4 className="font-semibold text-foreground">Top 10</h4>
                  <p className="text-xs text-muted-foreground">All-Time Profit</p>
                </CardContent>
              </Card>
              <Card className="glass-card border-primary/30">
                <CardContent className="p-4 text-center">
                  <Star className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <h4 className="font-semibold text-foreground">Streak x15</h4>
                  <p className="text-xs text-muted-foreground">Predicciones Correctas</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
