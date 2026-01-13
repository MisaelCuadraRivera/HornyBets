"use client"

import { Header } from "@/components/layout/header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Target, Award, Users, Flame, Star, TrendingDown } from "lucide-react"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { MarketCard } from "@/components/markets/market-card"
import type { CreatorHub, MarketWithCategory } from "@/lib/db/types"

export default function CreatorHubPage() {
  const params = useParams()
  const address = params.address as string
  const [hub, setHub] = useState<CreatorHub | null>(null)
  const [markets, setMarkets] = useState<MarketWithCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [isFollowing, setIsFollowing] = useState(false)

  useEffect(() => {
    fetchHub()
  }, [address])

  const fetchHub = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/creators/${address}/hub`)
      const data = await res.json()
      setHub(data.hub)
      setMarkets(data.markets || [])
    } catch (error) {
      console.error("Error fetching creator hub:", error)
    } finally {
      setLoading(false)
    }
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

  if (!hub) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="text-center py-12">
              <Flame className="h-12 w-12 mx-auto mb-4 opacity-50 text-muted-foreground" />
              <p className="text-muted-foreground">Creator hub no encontrado</p>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Creator Header */}
        <div className="mb-8">
          <div className="h-32 rounded-xl bg-gradient-to-r from-primary to-fire-orange mb-6" />
          <div className="px-4 sm:px-6">
            <div className="-mt-16 flex flex-col sm:flex-row sm:items-end sm:gap-6">
              <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center text-3xl font-bold text-foreground border-4 border-background">
                {hub.user?.display_name?.slice(0, 2) || hub.user?.username?.slice(0, 2) || "C"}
              </div>
              <div className="mt-4 sm:mt-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold text-foreground">{hub.hub_name}</h1>
                  <Badge className="bg-fire-orange/20 text-fire-orange border-0">Creator</Badge>
                  {hub.user?.is_verified && (
                    <Badge className="bg-primary/20 text-primary border-0">Verificado</Badge>
                  )}
                </div>
                {hub.description && <p className="text-muted-foreground mt-2">{hub.description}</p>}
              </div>
              <div className="mt-4 sm:mt-0">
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
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">${Number(hub.total_volume || 0).toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">Volumen Total</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className={`text-2xl font-bold ${Number(hub.accuracy_rate || 0) >= 70 ? "text-neon-green" : "text-gradient"}`}>
                {Number(hub.accuracy_rate || 0).toFixed(0)}%
              </p>
              <p className="text-xs text-muted-foreground">Precisión</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">{hub.total_markets || 0}</p>
              <p className="text-xs text-muted-foreground">Mercados Creados</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">{hub.followers_count || 0}</p>
              <p className="text-xs text-muted-foreground">Seguidores</p>
            </CardContent>
          </Card>
        </div>

        {/* Markets */}
        <Tabs defaultValue="activos" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="activos">Activos</TabsTrigger>
            <TabsTrigger value="resueltos">Resueltos</TabsTrigger>
            <TabsTrigger value="todos">Todos</TabsTrigger>
          </TabsList>

          <TabsContent value="activos">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {markets
                .filter((m) => m.status === "active")
                .map((market) => (
                  <MarketCard key={market.id} market={market} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="resueltos">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {markets
                .filter((m) => m.status === "resolved")
                .map((market) => (
                  <MarketCard key={market.id} market={market} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="todos">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {markets.map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
