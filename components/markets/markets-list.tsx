"use client"

import { useState } from "react"
import { useMarkets } from "@/lib/hooks/use-market"
import { MarketCard } from "./market-card"
import { LadderMarketCard } from "./ladder-market-card"
import { ClosestWinsCard } from "./closest-wins-card"
import { ParleyCard } from "./parley-card"
import { MultiOutcomeCard } from "./multi-outcome-card"
import { SentimentBattleCard } from "./sentiment-battle-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Loader2 } from "lucide-react"
import type { MarketWithCategory } from "@/lib/db/types"

const CATEGORIES = [
  { slug: "", label: "Todos" },
  { slug: "politics", label: "Política" },
  { slug: "sports", label: "Deportes" },
  { slug: "crypto", label: "Crypto" },
  { slug: "technology", label: "Tecnología" },
  { slug: "economics", label: "Economía" },
  { slug: "entertainment", label: "Entretenimiento" },
]

const SORT_OPTIONS = [
  { value: "volume", label: "Volumen" },
  { value: "newest", label: "Recientes" },
  { value: "ending", label: "Por Terminar" },
  { value: "liquidity", label: "Liquidez" },
]

export function MarketsList() {
  const [category, setCategory] = useState("")
  const [sort, setSort] = useState("volume")
  const [search, setSearch] = useState("")

  const { markets, isLoading, total } = useMarkets({
    category: category || undefined,
    sort,
    status: "active",
    limit: 20,
  })

  const filteredMarkets = search ? markets.filter((m) => m.title.toLowerCase().includes(search.toLowerCase())) : markets

  // Render appropriate card based on market type
  const renderMarketCard = (market: MarketWithCategory) => {
    switch (market.market_type) {
      case "ladder":
        return <LadderMarketCard key={market.id} market={market} />
      case "closest_wins":
        return <ClosestWinsCard key={market.id} market={market} />
      case "parley":
        return <ParleyCard key={market.id} market={market} />
      case "multi_outcome":
        return <MultiOutcomeCard key={market.id} market={market} />
      case "creator":
        return <SentimentBattleCard key={market.id} market={market} />
      default:
        return <MarketCard key={market.id} market={market} />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar mercados..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          {SORT_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant={sort === option.value ? "default" : "ghost"}
              size="sm"
              onClick={() => setSort(option.value)}
              className={sort === option.value ? "bg-gradient-to-r from-primary to-fire-orange" : ""}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      <Tabs value={category} onValueChange={setCategory}>
        <TabsList className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0">
          {CATEGORIES.map((cat) => (
            <TabsTrigger
              key={cat.slug}
              value={cat.slug}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredMarkets.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-12 text-center">
          <p className="text-muted-foreground">No se encontraron mercados</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMarkets.map((market) => renderMarketCard(market))}
          </div>
          {total > filteredMarkets.length && (
            <div className="flex justify-center">
              <Button variant="outline" className="neon-border bg-transparent">
                Cargar Más
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
