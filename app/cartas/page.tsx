"use client"

import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Flame, Star, Sparkles, Package, ShoppingCart, ArrowUpDown } from "lucide-react"
import { useState } from "react"

type CardRarity = "common" | "rare" | "epic" | "legendary"

interface DeckCardItem {
  id: string
  market_title: string
  rarity: CardRarity
  floor_price: number
  current_supply: number
  max_supply: number
  boost_multiplier: number
  image_query: string
}

const mockCards: DeckCardItem[] = [
  {
    id: "c1",
    market_title: "BTC alcanza $100K",
    rarity: "legendary",
    floor_price: 250,
    current_supply: 47,
    max_supply: 100,
    boost_multiplier: 3.0,
    image_query: "bitcoin golden coin crypto legendary",
  },
  {
    id: "c2",
    market_title: "Trump gana 2028",
    rarity: "epic",
    floor_price: 85,
    current_supply: 234,
    max_supply: 500,
    boost_multiplier: 2.0,
    image_query: "political election epic card",
  },
  {
    id: "c3",
    market_title: "Apple Vision Pro 3",
    rarity: "rare",
    floor_price: 32,
    current_supply: 567,
    max_supply: 1000,
    boost_multiplier: 1.5,
    image_query: "apple technology futuristic",
  },
  {
    id: "c4",
    market_title: "ETH supera a BTC",
    rarity: "legendary",
    floor_price: 320,
    current_supply: 23,
    max_supply: 50,
    boost_multiplier: 3.5,
    image_query: "ethereum flipping bitcoin legendary",
  },
  {
    id: "c5",
    market_title: "Tesla $500",
    rarity: "common",
    floor_price: 8,
    current_supply: 2345,
    max_supply: 5000,
    boost_multiplier: 1.0,
    image_query: "tesla stock market",
  },
  {
    id: "c6",
    market_title: "Super Bowl Chiefs",
    rarity: "rare",
    floor_price: 28,
    current_supply: 678,
    max_supply: 1000,
    boost_multiplier: 1.5,
    image_query: "american football championship",
  },
  {
    id: "c7",
    market_title: "Solana top 3",
    rarity: "epic",
    floor_price: 95,
    current_supply: 189,
    max_supply: 500,
    boost_multiplier: 2.0,
    image_query: "solana crypto purple epic",
  },
  {
    id: "c8",
    market_title: "Fed no sube tasas 2026",
    rarity: "common",
    floor_price: 5,
    current_supply: 4521,
    max_supply: 10000,
    boost_multiplier: 1.0,
    image_query: "federal reserve economics",
  },
]

const rarityConfig = {
  common: {
    label: "Común",
    color: "text-gray-400",
    bg: "bg-gray-400/10",
    border: "border-gray-400/30",
    glow: "",
  },
  rare: {
    label: "Rara",
    color: "text-electric-blue",
    bg: "bg-electric-blue/10",
    border: "border-electric-blue/30",
    glow: "shadow-electric-blue/20",
  },
  epic: {
    label: "Épica",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    glow: "shadow-primary/30",
  },
  legendary: {
    label: "Legendaria",
    color: "text-fire-orange",
    bg: "bg-fire-orange/10",
    border: "border-fire-orange/30",
    glow: "shadow-fire-orange/40 shadow-lg",
  },
}

function DeckCardComponent({ card }: { card: DeckCardItem }) {
  const config = rarityConfig[card.rarity]

  return (
    <Card
      className={`glass-card overflow-hidden hover:scale-[1.03] transition-all duration-300 ${config.border} ${config.glow}`}
    >
      {/* Card Image Area */}
      <div
        className={`h-40 bg-gradient-to-br ${
          card.rarity === "legendary"
            ? "from-fire-orange/30 to-primary/30"
            : card.rarity === "epic"
              ? "from-primary/30 to-electric-blue/30"
              : card.rarity === "rare"
                ? "from-electric-blue/30 to-neon-green/30"
                : "from-gray-500/20 to-gray-600/20"
        } relative`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {card.rarity === "legendary" && <Flame className="h-16 w-16 text-fire-orange opacity-50" />}
          {card.rarity === "epic" && <Star className="h-16 w-16 text-primary opacity-50" />}
          {card.rarity === "rare" && <Sparkles className="h-16 w-16 text-electric-blue opacity-50" />}
          {card.rarity === "common" && <Package className="h-16 w-16 text-gray-500 opacity-50" />}
        </div>
        <Badge className={`absolute top-2 right-2 ${config.bg} ${config.color} border-0 text-xs`}>{config.label}</Badge>
        <Badge className={`absolute top-2 left-2 bg-black/50 text-white border-0 text-xs`}>
          x{card.boost_multiplier.toFixed(1)}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground text-sm line-clamp-2 mb-3">{card.market_title}</h3>

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-muted-foreground">Floor</p>
            <p className={`font-bold ${config.color}`}>${card.floor_price}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Supply</p>
            <p className="font-medium text-foreground">
              {card.current_supply}/{card.max_supply}
            </p>
          </div>
        </div>

        <Button
          className={`w-full ${
            card.rarity === "legendary"
              ? "bg-gradient-to-r from-fire-orange to-primary"
              : card.rarity === "epic"
                ? "bg-gradient-to-r from-primary to-electric-blue"
                : "bg-secondary hover:bg-secondary/80"
          }`}
          size="sm"
        >
          <ShoppingCart className="h-4 w-4 mr-1" />
          Comprar
        </Button>
      </CardContent>
    </Card>
  )
}

export default function CardsPage() {
  const [rarityFilter, setRarityFilter] = useState<CardRarity | "all">("all")

  const filteredCards = rarityFilter === "all" ? mockCards : mockCards.filter((c) => c.rarity === rarityFilter)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fire-orange">
              <Flame className="h-7 w-7 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Cartas Coleccionables</h1>
              <p className="text-muted-foreground">Colecciona, tradea y boost tus ganancias.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">{mockCards.length}</p>
              <p className="text-xs text-muted-foreground">Cartas Únicas</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-fire-orange">4</p>
              <p className="text-xs text-muted-foreground">Legendarias</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-gradient">$45.2K</p>
              <p className="text-xs text-muted-foreground">Volumen 24h</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-neon-green">+12%</p>
              <p className="text-xs text-muted-foreground">Floor Promedio</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="marketplace" className="w-full">
          <TabsList className="bg-secondary/50 p-1 mb-6">
            <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
            <TabsTrigger value="mis-cartas">Mis Cartas</TabsTrigger>
            <TabsTrigger value="abrir-pack">Abrir Pack</TabsTrigger>
          </TabsList>

          <TabsContent value="marketplace">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Button
                variant={rarityFilter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setRarityFilter("all")}
                className={rarityFilter === "all" ? "bg-gradient-to-r from-primary to-fire-orange" : "bg-transparent"}
              >
                Todas
              </Button>
              <Button
                variant={rarityFilter === "legendary" ? "default" : "outline"}
                size="sm"
                onClick={() => setRarityFilter("legendary")}
                className={
                  rarityFilter === "legendary"
                    ? "bg-fire-orange"
                    : "border-fire-orange/30 text-fire-orange bg-transparent"
                }
              >
                <Flame className="h-3 w-3 mr-1" />
                Legendarias
              </Button>
              <Button
                variant={rarityFilter === "epic" ? "default" : "outline"}
                size="sm"
                onClick={() => setRarityFilter("epic")}
                className={rarityFilter === "epic" ? "bg-primary" : "border-primary/30 text-primary bg-transparent"}
              >
                <Star className="h-3 w-3 mr-1" />
                Épicas
              </Button>
              <Button
                variant={rarityFilter === "rare" ? "default" : "outline"}
                size="sm"
                onClick={() => setRarityFilter("rare")}
                className={
                  rarityFilter === "rare"
                    ? "bg-electric-blue"
                    : "border-electric-blue/30 text-electric-blue bg-transparent"
                }
              >
                <Sparkles className="h-3 w-3 mr-1" />
                Raras
              </Button>
              <Button
                variant={rarityFilter === "common" ? "default" : "outline"}
                size="sm"
                onClick={() => setRarityFilter("common")}
                className={
                  rarityFilter === "common" ? "bg-gray-500" : "border-gray-500/30 text-gray-400 bg-transparent"
                }
              >
                Comunes
              </Button>

              <div className="flex-1" />

              <Button variant="ghost" size="sm" className="text-muted-foreground">
                <ArrowUpDown className="h-4 w-4 mr-1" />
                Ordenar
              </Button>
            </div>

            {/* Cards Grid */}
            <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              {filteredCards.map((card) => (
                <DeckCardComponent key={card.id} card={card} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mis-cartas">
            <div className="text-center py-12 text-muted-foreground">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Conecta tu wallet para ver tus cartas</p>
            </div>
          </TabsContent>

          <TabsContent value="abrir-pack">
            <div className="max-w-md mx-auto">
              <Card className="neon-border overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-primary to-fire-orange flex items-center justify-center">
                  <div className="text-center">
                    <Package className="h-16 w-16 text-foreground mx-auto mb-2 animate-bounce" />
                    <p className="text-foreground font-bold">Mystery Pack</p>
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-2">Abre un Pack</h3>
                  <p className="text-muted-foreground mb-4">Cada pack contiene 5 cartas aleatorias. Probabilidades:</p>
                  <div className="grid grid-cols-4 gap-2 mb-6 text-xs">
                    <div className="p-2 rounded bg-gray-500/10">
                      <p className="text-gray-400">Común</p>
                      <p className="font-bold">70%</p>
                    </div>
                    <div className="p-2 rounded bg-electric-blue/10">
                      <p className="text-electric-blue">Rara</p>
                      <p className="font-bold">20%</p>
                    </div>
                    <div className="p-2 rounded bg-primary/10">
                      <p className="text-primary">Épica</p>
                      <p className="font-bold">8%</p>
                    </div>
                    <div className="p-2 rounded bg-fire-orange/10">
                      <p className="text-fire-orange">Legend</p>
                      <p className="font-bold">2%</p>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-fire-orange" size="lg">
                    Abrir Pack - $25
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
