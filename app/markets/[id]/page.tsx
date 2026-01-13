import { Header } from "@/components/layout/header"
import { MarketDetail } from "@/components/markets/market-detail"

export default async function MarketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <MarketDetail marketId={id} />
      </main>
    </div>
  )
}
