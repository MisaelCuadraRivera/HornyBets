"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Trophy, 
  TrendingUp, 
  Calendar, 
  Copy, 
  Check, 
  Star,
  Wallet,
  Mail,
  Phone,
  User as UserIcon,
  Edit,
  Award,
  Target,
  BarChart3,
  Layers,
  Swords
} from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/auth/context"
import { useRouter } from "next/navigation"
import useSWR from "swr"

const fetcher = (url: string) => 
  fetch(url, { credentials: "include" }).then((res) => {
    if (!res.ok) throw new Error("Error al cargar perfil")
    return res.json()
  })

export default function MyProfilePage() {
  const { isAuthenticated, user, isLoading: authLoading } = useAuth()
  const router = useRouter()
  const [copied, setCopied] = useState(false)

  const { data, error, isLoading } = useSWR(
    isAuthenticated ? "/api/users/me/profile" : null,
    fetcher
  )

  useEffect(() => {
    // Esperar a que termine la carga inicial antes de redirigir
    // Solo redirigir si definitivamente no está autenticado después de cargar
    if (!authLoading && !isAuthenticated && !isLoading) {
      // Dar un pequeño delay para asegurar que la verificación terminó
      const timer = setTimeout(() => {
        router.push("/")
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isAuthenticated, authLoading, isLoading, router])

  const copyAddress = () => {
    if (user?.wallet_address) {
      navigator.clipboard.writeText(user.wallet_address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Mostrar loading mientras se verifica la sesión
  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Verificando sesión...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // Solo redirigir si definitivamente no está autenticado
  if (!authLoading && !isLoading && !isAuthenticated) {
    return null // El useEffect manejará la redirección
  }

  // Si no hay user pero está autenticado, mostrar error
  if (isAuthenticated && !user && !isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-destructive">Error: Usuario no encontrado</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-destructive">Error al cargar el perfil</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  const profile = data?.profile || user
  const markets = data?.markets || []
  const battles = data?.battles || []
  const achievements = data?.achievements || []
  const stats = data?.stats || { total_positions: 0, active_positions: 0, total_pnl: 0 }

  const displayName = profile.display_name || profile.full_name || profile.username || "Usuario"
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative mb-8">
          {/* Banner */}
          <div className="h-48 w-full rounded-2xl bg-gradient-to-br from-primary/20 via-fire-orange/20 to-primary/20 flex items-center justify-center">
            {profile.banner_url ? (
              <img src={profile.banner_url} alt="Banner" className="h-full w-full object-cover rounded-2xl" />
            ) : (
              <div className="text-4xl font-bold text-primary/30">HornyBets</div>
            )}
          </div>

          {/* Avatar & Info */}
          <div className="px-4 sm:px-6">
            <div className="-mt-16 flex flex-col sm:flex-row sm:items-end sm:gap-6">
              <div className="h-32 w-32 rounded-2xl bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-4xl font-bold text-foreground border-4 border-background shadow-lg">
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt={displayName} className="h-full w-full rounded-2xl object-cover" />
                ) : (
                  initials
                )}
              </div>
              <div className="mt-4 sm:mt-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground">{displayName}</h1>
                  {profile.is_verified && (
                    <Badge className="bg-primary/20 text-primary border-0">
                      <Check className="h-3 w-3 mr-1" />
                      Verificado
                    </Badge>
                  )}
                  {profile.is_creator && (
                    <Badge className="bg-fire-orange/20 text-fire-orange border-0">Creator</Badge>
                  )}
                </div>
                <p className="text-muted-foreground">@{profile.username || "sin-username"}</p>
                {profile.bio && (
                  <p className="mt-2 text-foreground max-w-2xl">{profile.bio}</p>
                )}
              </div>
              <div className="mt-4 sm:mt-0 flex gap-2">
                <Button variant="outline" className="neon-border bg-transparent" onClick={copyAddress}>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
                <Button variant="outline" className="neon-border bg-transparent">
                  <Edit className="h-4 w-4 mr-2" />
                  Editar Perfil
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
              {profile.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>{profile.email}</span>
                </div>
              )}
              {profile.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                <span className="font-mono text-xs">{profile.wallet_address}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-neon-green" />
                    <div>
                      <p className="text-xs text-muted-foreground">Profit Total</p>
                      <p className="text-lg font-bold text-foreground">
                        ${Number(profile.total_profit || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Win Rate</p>
                      <p className="text-lg font-bold text-foreground">
                        {Number(profile.win_rate || 0).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-fire-orange" />
                    <div>
                      <p className="text-xs text-muted-foreground">Trades</p>
                      <p className="text-lg font-bold text-foreground">
                        {Number(profile.total_trades || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Reputación</p>
                      <p className="text-lg font-bold text-foreground">
                        {Number(profile.reputation_score || 0).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Social Stats */}
            <div className="mt-4 flex gap-6 text-sm">
              <div>
                <span className="font-semibold text-foreground">{profile.followers_count || 0}</span>
                <span className="text-muted-foreground ml-1">seguidores</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">{profile.following_count || 0}</span>
                <span className="text-muted-foreground ml-1">siguiendo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="markets" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="markets">Mercados</TabsTrigger>
            <TabsTrigger value="battles">Batallas</TabsTrigger>
            <TabsTrigger value="achievements">Logros</TabsTrigger>
            <TabsTrigger value="stats">Estadísticas</TabsTrigger>
          </TabsList>

          <TabsContent value="markets" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="h-5 w-5" />
                  Mis Mercados ({markets.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {markets.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No has creado ningún mercado todavía.
                    <Link href="/proponer" className="text-primary ml-1 hover:underline">
                      Crea uno ahora
                    </Link>
                  </p>
                ) : (
                  <div className="space-y-3">
                    {markets.map((market) => (
                      <Link
                        key={market.id}
                        href={`/markets/${market.id}`}
                        className="block p-4 rounded-lg border hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{market.title}</h3>
                            <div className="mt-2 flex items-center gap-4 text-sm text-muted-foreground">
                              <span>Volumen: ${Number(market.total_volume || 0).toLocaleString()}</span>
                              <Badge variant={market.status === "active" ? "default" : "secondary"}>
                                {market.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="battles" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Swords className="h-5 w-5" />
                  Mis Batallas ({battles.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {battles.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No has participado en ninguna batalla todavía.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {battles.map((battle) => (
                      <div
                        key={battle.id}
                        className="p-4 rounded-lg border hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">Batalla #{battle.id.slice(0, 8)}</span>
                              {battle.challenger_won === true && (
                                <Badge className="bg-neon-green/20 text-neon-green">Ganada</Badge>
                              )}
                              {battle.challenger_won === false && (
                                <Badge variant="destructive">Perdida</Badge>
                              )}
                              {battle.challenger_won === null && (
                                <Badge variant="secondary">Pendiente</Badge>
                              )}
                            </div>
                            <div className="mt-2 text-sm text-muted-foreground">
                              <span>Stake: ${Number(battle.stake_amount || 0).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Logros Desbloqueados ({achievements.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {achievements.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Aún no has desbloqueado ningún logro.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className="p-4 rounded-lg border bg-gradient-to-br from-primary/5 to-fire-orange/5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-2xl">
                            {achievement.icon_url ? (
                              <img src={achievement.icon_url} alt={achievement.name} className="h-full w-full rounded-lg object-cover" />
                            ) : (
                              "🏆"
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground">{achievement.name}</h3>
                              <Badge variant="secondary" className="text-xs">
                                {achievement.rarity}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{achievement.description || "Sin descripción"}</p>
                            <p className="text-xs text-muted-foreground mt-2">
                              Desbloqueado: {new Date(achievement.unlocked_at).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Estadísticas Detalladas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">Posiciones Totales</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {stats.total_positions || 0}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">Posiciones Activas</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      {stats.active_positions || 0}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border">
                    <p className="text-sm text-muted-foreground">P&L Realizado</p>
                    <p className={`text-2xl font-bold mt-1 ${
                      (stats.total_pnl || 0) >= 0 ? "text-neon-green" : "text-destructive"
                    }`}>
                      ${Number(stats.total_pnl || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
