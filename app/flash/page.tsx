"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Zap, Clock, TrendingUp, TrendingDown, Flame, Timer, AlertTriangle, ArrowRight } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

const flashMarkets = [
  {
    id: "f1",
    title: "¿BTC subirá en los próximos 15 minutos?",
    yes_price: 0.52,
    total_volume: 12500,
    duration_minutes: 15,
    time_remaining: 847, // seconds
    category: "Crypto",
    is_hot: true,
  },
  {
    id: "f2",
    title: "¿Habrá tweet de Elon Musk antes de las 6pm?",
    yes_price: 0.34,
    total_volume: 8900,
    duration_minutes: 30,
    time_remaining: 1423,
    category: "Social",
    is_hot: false,
  },
  {
    id: "f3",
    title: "¿ETH tocará $3,850 en la próxima hora?",
    yes_price: 0.68,
    total_volume: 34200,
    duration_minutes: 60,
    time_remaining: 2156,
    category: "Crypto",
    is_hot: true,
  },
  {
    id: "f4",
    title: "¿El próximo bloque de BTC será par o impar?",
    yes_price: 0.51,
    total_volume: 5600,
    duration_minutes: 5,
    time_remaining: 234,
    category: "Fun",
    is_hot: false,
  },
  {
    id: "f5",
    title: "¿SOL superará los $200 en 30 min?",
    yes_price: 0.23,
    total_volume: 18700,
    duration_minutes: 30,
    time_remaining: 1678,
    category: "Crypto",
    is_hot: true,
  },
]

function formatTimeRemaining(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

function FlashMarketCard({ market }: { market: (typeof flashMarkets)[0] }) {
  const [timeRemaining, setTimeRemaining] = useState(market.time_remaining)
  const progress = ((market.duration_minutes * 60 - timeRemaining) / (market.duration_minutes * 60)) * 100

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => Math.max(0, prev - 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const isUrgent = timeRemaining < 300 // Less than 5 minutes

  return (
    <Card
      className={`glass-card hover:scale-[1.02] transition-all duration-300 ${isUrgent ? "border-fire-orange/50 animate-pulse" : ""}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {market.category}
            </Badge>
            {market.is_hot && (
              <Badge className="bg-fire-orange/20 text-fire-orange border-fire-orange/50 text-xs">
                <Flame className="h-3 w-3 mr-1" /> HOT
              </Badge>
            )}
          </div>
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isUrgent ? "bg-fire-orange/20 text-fire-orange animate-pulse" : "bg-secondary text-muted-foreground"
            }`}
          >
            {isUrgent ? <AlertTriangle className="h-3 w-3" /> : <Timer className="h-3 w-3" />}
            {formatTimeRemaining(timeRemaining)}
          </div>
        </div>

        <h3 className="font-semibold text-foreground mb-3 line-clamp-2">{market.title}</h3>

        {/* Progress bar showing time elapsed */}
        <div className="mb-4">
          <Progress value={progress} className="h-1.5" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>{market.duration_minutes} min total</span>
            <span>${market.total_volume.toLocaleString()} vol</span>
          </div>
        </div>

        {/* Price buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="border-neon-green/50 bg-neon-green/10 hover:bg-neon-green/20 text-neon-green"
          >
            <TrendingUp className="h-4 w-4 mr-1" />
            SÍ {(market.yes_price * 100).toFixed(0)}¢
          </Button>
          <Button
            variant="outline"
            className="border-destructive/50 bg-destructive/10 hover:bg-destructive/20 text-destructive"
          >
            <TrendingDown className="h-4 w-4 mr-1" />
            NO {((1 - market.yes_price) * 100).toFixed(0)}¢
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function FlashMarketsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fire-orange to-primary animate-pulse">
              <Zap className="h-7 w-7 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Flash Markets</h1>
              <p className="text-muted-foreground">Mercados de 5 a 60 minutos. Adrenalina pura.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-fire-orange/10 border border-fire-orange/20">
            <AlertTriangle className="h-5 w-5 text-fire-orange shrink-0" />
            <p className="text-sm text-fire-orange">
              <strong>Advertencia:</strong> Los Flash Markets son de alta volatilidad. Pueden ser adictivos y las
              pérdidas pueden ser rápidas. Apuesta responsablemente.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-fire-orange">{flashMarkets.length}</p>
              <p className="text-xs text-muted-foreground">Activos Ahora</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">$79.9K</p>
              <p className="text-xs text-muted-foreground">Volumen 1h</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">1,247</p>
              <p className="text-xs text-muted-foreground">Trades 1h</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-neon-green">52%</p>
              <p className="text-xs text-muted-foreground">Resueltos SÍ</p>
            </CardContent>
          </Card>
        </div>

        {/* Duration Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button variant="outline" className="neon-border bg-primary/20 shrink-0">
            Todos
          </Button>
          <Button variant="ghost" className="shrink-0">
            <Clock className="h-4 w-4 mr-1" />5 min
          </Button>
          <Button variant="ghost" className="shrink-0">
            <Clock className="h-4 w-4 mr-1" />
            15 min
          </Button>
          <Button variant="ghost" className="shrink-0">
            <Clock className="h-4 w-4 mr-1" />
            30 min
          </Button>
          <Button variant="ghost" className="shrink-0">
            <Clock className="h-4 w-4 mr-1" />
            60 min
          </Button>
        </div>

        {/* Flash Markets Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flashMarkets.map((market) => (
            <FlashMarketCard key={market.id} market={market} />
          ))}
        </div>

        {/* Create Flash Market CTA */}
        <Card className="neon-border mt-8">
          <CardContent className="p-6 text-center">
            <Zap className="h-12 w-12 mx-auto mb-4 text-fire-orange" />
            <h3 className="text-xl font-bold text-foreground mb-2">¿Tienes una idea para un Flash Market?</h3>
            <p className="text-muted-foreground mb-4">
              Propón un evento de corta duración y si es aprobado, se crea en minutos.
            </p>
            <Link href="/proponer?type=flash">
              <Button className="bg-gradient-to-r from-fire-orange to-primary">
                Proponer Flash Market
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
