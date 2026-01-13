"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  TrendingUp,
  TrendingDown,
  ImageIcon,
  BarChart3,
  Send,
  Flame,
  Trophy,
  Users,
  Sparkles,
} from "lucide-react"
import { useState } from "react"
import { useWallet } from "@/lib/wallet/context"
import Link from "next/link"

// Mock data para posts
const mockPosts = [
  {
    id: "1",
    user: {
      display_name: "CryptoRey",
      username: "cryptorey",
      avatar: null,
      win_rate: 92,
      is_verified: true,
    },
    content:
      "ETH va a romper los $4k esta semana. La liquidez en el order book está muy thin arriba de $3.8k. All in en SÍ al 62%.",
    market: { title: "¿ETH superará $4,000 esta semana?", yes_price: 0.62 },
    position_side: "YES" as const,
    likes_count: 247,
    comments_count: 34,
    reposts_count: 12,
    created_at: "hace 2h",
    is_liked: false,
  },
  {
    id: "2",
    user: {
      display_name: "DeFiDegen",
      username: "defidegen",
      avatar: null,
      win_rate: 78,
      is_verified: false,
    },
    content:
      "La liga de esta semana está imposible. 3 acertadas de 5. Vamos por el comeback. El mercado de Apple me tiene nervioso.",
    market: null,
    position_side: null,
    likes_count: 89,
    comments_count: 12,
    reposts_count: 3,
    created_at: "hace 4h",
    is_liked: true,
  },
  {
    id: "3",
    user: {
      display_name: "MaxProfit",
      username: "maxprofit",
      avatar: null,
      win_rate: 85,
      is_verified: true,
    },
    content:
      "Acabo de dropear una carta LEGENDARIA del mercado de las elecciones. Si alguien quiere tradear, mis DMs están abiertos. Busco cartas épicas de crypto.",
    market: null,
    position_side: null,
    likes_count: 512,
    comments_count: 89,
    reposts_count: 45,
    created_at: "hace 6h",
    is_liked: false,
  },
  {
    id: "4",
    user: {
      display_name: "WhaleAlert",
      username: "whalealert",
      avatar: null,
      win_rate: 95,
      is_verified: true,
    },
    content:
      "Movimiento grande detectado: Alguien acaba de comprar $50k en NO para el mercado de la Fed. Insider info? El mercado se movió 8% en 10 minutos.",
    market: { title: "¿La Fed bajará tasas en enero?", yes_price: 0.34 },
    position_side: "NO" as const,
    likes_count: 1234,
    comments_count: 156,
    reposts_count: 234,
    created_at: "hace 8h",
    is_liked: false,
  },
]

const topTraders = [
  { rank: 1, name: "WhaleAlert", win_rate: 95, profit: "+$234,567", avatar_color: "from-neon-green to-electric-blue" },
  { rank: 2, name: "CryptoRey", win_rate: 92, profit: "+$187,234", avatar_color: "from-primary to-fire-orange" },
  { rank: 3, name: "MaxProfit", win_rate: 85, profit: "+$145,890", avatar_color: "from-fire-orange to-primary" },
  { rank: 4, name: "DeFiDegen", win_rate: 78, profit: "+$98,765", avatar_color: "from-electric-blue to-neon-green" },
  { rank: 5, name: "PredictorPro", win_rate: 76, profit: "+$87,654", avatar_color: "from-primary to-electric-blue" },
]

export default function SocialPage() {
  const { isConnected } = useWallet()
  const [newPost, setNewPost] = useState("")
  const [posts, setPosts] = useState(mockPosts)

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            is_liked: !post.is_liked,
            likes_count: post.is_liked ? post.likes_count - 1 : post.likes_count + 1,
          }
        }
        return post
      }),
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            {isConnected && (
              <Card className="glass-card">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0">
                      TU
                    </div>
                    <div className="flex-1 space-y-4">
                      <Textarea
                        placeholder="¿Qué predicción tienes hoy?"
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        className="min-h-[80px] resize-none bg-secondary/50 border-0"
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                            <ImageIcon className="h-4 w-4 mr-1" />
                            Imagen
                          </Button>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                            <BarChart3 className="h-4 w-4 mr-1" />
                            Mercado
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-primary to-fire-orange"
                          disabled={!newPost.trim()}
                        >
                          <Send className="h-4 w-4 mr-1" />
                          Publicar
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Feed Tabs */}
            <Tabs defaultValue="para-ti" className="w-full">
              <TabsList className="w-full bg-secondary/50 p-1">
                <TabsTrigger value="para-ti" className="flex-1">
                  Para Ti
                </TabsTrigger>
                <TabsTrigger value="siguiendo" className="flex-1">
                  Siguiendo
                </TabsTrigger>
                <TabsTrigger value="trending" className="flex-1">
                  Trending
                </TabsTrigger>
              </TabsList>

              <TabsContent value="para-ti" className="mt-6 space-y-4">
                {posts.map((post) => (
                  <Card key={post.id} className="glass-card hover:bg-secondary/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <Link href={`/perfil/${post.user.username}`}>
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
                            {getInitials(post.user.display_name)}
                          </div>
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <Link href={`/perfil/${post.user.username}`}>
                              <span className="font-semibold text-foreground hover:underline cursor-pointer">
                                {post.user.display_name}
                              </span>
                            </Link>
                            {post.user.is_verified && (
                              <Badge variant="outline" className="text-[10px] border-primary text-primary">
                                Verificado
                              </Badge>
                            )}
                            <Badge
                              variant="outline"
                              className={`text-[10px] ${
                                post.user.win_rate >= 90
                                  ? "border-neon-green text-neon-green"
                                  : post.user.win_rate >= 80
                                    ? "border-fire-orange text-fire-orange"
                                    : "border-muted-foreground"
                              }`}
                            >
                              {post.user.win_rate}% Win
                            </Badge>
                            <span className="text-xs text-muted-foreground">@{post.user.username}</span>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-xs text-muted-foreground">{post.created_at}</span>
                          </div>

                          <p className="mt-2 text-sm text-foreground leading-relaxed">{post.content}</p>

                          {/* Market Reference */}
                          {post.market && (
                            <div className="mt-3 p-3 rounded-lg bg-secondary/50 border border-border">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-foreground">{post.market.title}</span>
                                <Badge
                                  className={
                                    post.position_side === "YES"
                                      ? "bg-neon-green/20 text-neon-green"
                                      : "bg-destructive/20 text-destructive"
                                  }
                                >
                                  {post.position_side === "YES" ? (
                                    <>
                                      <TrendingUp className="h-3 w-3 mr-1" /> SÍ
                                    </>
                                  ) : (
                                    <>
                                      <TrendingDown className="h-3 w-3 mr-1" /> NO
                                    </>
                                  )}
                                </Badge>
                              </div>
                              <div className="mt-2 flex items-center gap-2">
                                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-neon-green to-electric-blue"
                                    style={{ width: `${post.market.yes_price * 100}%` }}
                                  />
                                </div>
                                <span className="text-xs font-medium text-muted-foreground">
                                  {(post.market.yes_price * 100).toFixed(0)}%
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Actions */}
                          <div className="mt-4 flex items-center gap-6">
                            <button
                              onClick={() => handleLike(post.id)}
                              className={`flex items-center gap-1.5 text-sm transition-colors ${
                                post.is_liked ? "text-primary" : "text-muted-foreground hover:text-primary"
                              }`}
                            >
                              <Heart className={`h-4 w-4 ${post.is_liked ? "fill-primary" : ""}`} />
                              {post.likes_count}
                            </button>
                            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-electric-blue transition-colors">
                              <MessageCircle className="h-4 w-4" />
                              {post.comments_count}
                            </button>
                            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-neon-green transition-colors">
                              <Repeat2 className="h-4 w-4" />
                              {post.reposts_count}
                            </button>
                            <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-fire-orange transition-colors">
                              <Share className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="siguiendo" className="mt-6">
                <div className="text-center py-12 text-muted-foreground">
                  {isConnected ? (
                    <>
                      <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Sigue a otros apostadores para ver su contenido aquí</p>
                    </>
                  ) : (
                    <>
                      <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Conecta tu wallet para ver tu feed personalizado</p>
                    </>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="trending" className="mt-6 space-y-4">
                {posts
                  .slice()
                  .sort((a, b) => b.likes_count - a.likes_count)
                  .map((post) => (
                    <Card key={post.id} className="glass-card hover:bg-secondary/30 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex gap-3">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-sm font-bold shrink-0">
                            {getInitials(post.user.display_name)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-foreground">{post.user.display_name}</span>
                              <span className="text-xs text-muted-foreground">·</span>
                              <span className="text-xs text-muted-foreground">{post.created_at}</span>
                            </div>
                            <p className="mt-2 text-sm text-foreground">{post.content}</p>
                            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1 text-primary">
                                <Flame className="h-3 w-3" /> Trending
                              </span>
                              <span>{post.likes_count} likes</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Traders */}
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="h-5 w-5 text-fire-orange" />
                  <h3 className="font-bold text-foreground">Top Traders</h3>
                </div>
                <div className="space-y-3">
                  {topTraders.map((trader) => (
                    <Link
                      key={trader.rank}
                      href={`/perfil/${trader.name.toLowerCase()}`}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                    >
                      <span
                        className={`text-sm font-bold ${
                          trader.rank === 1
                            ? "text-fire-orange"
                            : trader.rank === 2
                              ? "text-muted-foreground"
                              : trader.rank === 3
                                ? "text-amber-600"
                                : "text-muted-foreground"
                        }`}
                      >
                        #{trader.rank}
                      </span>
                      <div
                        className={`h-8 w-8 rounded-full bg-gradient-to-br ${trader.avatar_color} flex items-center justify-center text-xs font-bold`}
                      >
                        {trader.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{trader.name}</p>
                        <p className="text-xs text-muted-foreground">{trader.win_rate}% win rate</p>
                      </div>
                      <span className="text-xs font-medium text-neon-green">{trader.profit}</span>
                    </Link>
                  ))}
                </div>
                <Link href="/ranking">
                  <Button variant="ghost" className="w-full mt-4 text-primary hover:text-primary">
                    Ver Ranking Completo
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Trending Markets */}
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">Mercados Trending</h3>
                </div>
                <div className="space-y-3">
                  <Link href="/mercados/1" className="block p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <p className="text-sm font-medium text-foreground">¿BTC superará $100k en Q1?</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-neon-green">SÍ 67%</span>
                      <span className="text-xs text-muted-foreground">$1.2M vol</span>
                    </div>
                  </Link>
                  <Link href="/mercados/2" className="block p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <p className="text-sm font-medium text-foreground">¿Apple lanzará Vision Pro 2?</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-neon-green">SÍ 82%</span>
                      <span className="text-xs text-muted-foreground">$890K vol</span>
                    </div>
                  </Link>
                  <Link href="/mercados/3" className="block p-2 rounded-lg hover:bg-secondary/50 transition-colors">
                    <p className="text-sm font-medium text-foreground">¿La Fed bajará tasas en enero?</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-destructive">NO 66%</span>
                      <span className="text-xs text-muted-foreground">$2.1M vol</span>
                    </div>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Quien seguir */}
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-electric-blue" />
                  <h3 className="font-bold text-foreground">A Quién Seguir</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "ElonWatcher", win_rate: 88, followers: "12.3K" },
                    { name: "PoliticsGuru", win_rate: 91, followers: "8.7K" },
                    { name: "SportsKing", win_rate: 79, followers: "5.2K" },
                  ].map((user) => (
                    <div key={user.name} className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-electric-blue to-primary flex items-center justify-center text-xs font-bold">
                        {user.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {user.followers} seguidores · {user.win_rate}% win
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="neon-border bg-transparent text-xs">
                        Seguir
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
