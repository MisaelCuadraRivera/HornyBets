import { Header } from "@/components/layout/header"
import { MarketsList } from "@/components/markets/markets-list"

export default function MarketsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Mercados</h1>
          <p className="mt-2 text-muted-foreground">
            Explora y apuesta en mercados de predicción de diversas categorías.
          </p>
        </div>

        <MarketsList />
      </main>
    </div>
  )
}
