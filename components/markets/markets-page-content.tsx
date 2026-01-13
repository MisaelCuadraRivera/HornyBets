"use client"

import { Header } from "@/components/layout/header"
import { MarketsList } from "@/components/markets/markets-list"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Search, SlidersHorizontal, Layers, Target, Zap, Trophy, Star, TrendingUp } from "lucide-react"
import { useState } from "react"
import { useSearchParams } from "next/navigation"

const marketTypes = [
  { value: "all", label: "Todos", icon: Layers },
  { value: "binary", label: "Clásico", icon: Target },
  { value: "ladder", label: "Escalera", icon: TrendingUp },
  { value: "closest", label: "Más Cercano", icon: Star },
  { value: "flash", label: "Flash", icon: Zap },
  { value: "league", label: "Liga", icon: Trophy },
]

const categories = [
  { value: "all", label: "Todas las Categorías" },
  { value: "crypto", label: "Crypto" },
  { value: "politics", label: "Política" },
  { value: "sports", label: "Deportes" },
  { value: "technology", label: "Tecnología" },
  { value: "entertainment", label: "Entretenimiento" },
  { value: "economics", label: "Economía" },
]

export function MarketsPageContent() {
  const searchParams = useSearchParams()
  const initialType = searchParams.get("type") || "all"

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState(initialType)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("volume")

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Mercados</h1>
          <p className="text-muted-foreground">Explora todos los mercados de predicción disponibles</p>
        </div>

        {/* Market Type Pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
          {marketTypes.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType(type.value)}
              className={`shrink-0 ${
                selectedType === type.value
                  ? "bg-gradient-to-r from-primary to-fire-orange"
                  : "neon-border bg-transparent"
              }`}
            >
              <type.icon className="h-4 w-4 mr-1" />
              {type.label}
            </Button>
          ))}
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar mercados..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-secondary/50 border-border"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[200px] bg-secondary/50 border-border">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[180px] bg-secondary/50 border-border">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="volume">Mayor Volumen</SelectItem>
              <SelectItem value="newest">Más Recientes</SelectItem>
              <SelectItem value="ending">Por Terminar</SelectItem>
              <SelectItem value="trending">Trending</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="neon-border bg-transparent">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Más Filtros
          </Button>
        </div>

        {/* Active Filters */}
        {(selectedType !== "all" || selectedCategory !== "all" || searchQuery) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {selectedType !== "all" && (
              <Badge variant="secondary" className="gap-1">
                Tipo: {marketTypes.find((t) => t.value === selectedType)?.label}
                <button onClick={() => setSelectedType("all")} className="ml-1 hover:text-destructive">
                  ×
                </button>
              </Badge>
            )}
            {selectedCategory !== "all" && (
              <Badge variant="secondary" className="gap-1">
                {categories.find((c) => c.value === selectedCategory)?.label}
                <button onClick={() => setSelectedCategory("all")} className="ml-1 hover:text-destructive">
                  ×
                </button>
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="secondary" className="gap-1">
                Buscar: {searchQuery}
                <button onClick={() => setSearchQuery("")} className="ml-1 hover:text-destructive">
                  ×
                </button>
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground text-xs"
              onClick={() => {
                setSelectedType("all")
                setSelectedCategory("all")
                setSearchQuery("")
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}

        {/* Markets List */}
        <MarketsList />
      </main>
    </div>
  )
}
