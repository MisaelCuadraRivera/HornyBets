"use client"

import { useOrderBook } from "@/lib/hooks/use-market"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2 } from "lucide-react"
import type { OrderBookEntry } from "@/lib/db/types"

interface OrderBookProps {
  marketId: string
}

function OrderBookSide({
  bids,
  asks,
  side,
}: {
  bids: OrderBookEntry[]
  asks: OrderBookEntry[]
  side: "YES" | "NO"
}) {
  const maxQuantity = Math.max(...bids.map((b) => b.quantity), ...asks.map((a) => a.quantity), 1)

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="mb-2 grid grid-cols-3 text-xs font-medium text-muted-foreground">
          <span>Price</span>
          <span className="text-center">Size</span>
          <span className="text-right">Total</span>
        </div>

        {asks.length > 0 ? (
          [...asks]
            .reverse()
            .slice(0, 8)
            .map((ask, i) => (
              <div key={`ask-${i}`} className="relative grid grid-cols-3 py-1 text-sm">
                <div
                  className="absolute inset-y-0 right-0 bg-chart-2/20"
                  style={{ width: `${(ask.quantity / maxQuantity) * 100}%` }}
                />
                <span className="relative z-10 font-mono text-chart-2">{(ask.price * 100).toFixed(1)}¢</span>
                <span className="relative z-10 text-center font-mono text-muted-foreground">
                  {ask.quantity.toFixed(2)}
                </span>
                <span className="relative z-10 text-right font-mono text-muted-foreground">
                  {(ask.quantity * ask.price).toFixed(2)}
                </span>
              </div>
            ))
        ) : (
          <div className="py-2 text-center text-xs text-muted-foreground">No asks</div>
        )}
      </div>

      <div className="border-y border-border py-2 text-center">
        <span className="text-lg font-bold text-foreground">
          {bids.length > 0 && asks.length > 0
            ? (((bids[0].price + asks[0].price) / 2) * 100).toFixed(1)
            : bids.length > 0
              ? (bids[0].price * 100).toFixed(1)
              : asks.length > 0
                ? (asks[0].price * 100).toFixed(1)
                : "50.0"}
          ¢
        </span>
        <span className="ml-2 text-xs text-muted-foreground">mid</span>
      </div>

      <div className="space-y-1">
        {bids.length > 0 ? (
          bids.slice(0, 8).map((bid, i) => (
            <div key={`bid-${i}`} className="relative grid grid-cols-3 py-1 text-sm">
              <div
                className="absolute inset-y-0 right-0 bg-chart-1/20"
                style={{ width: `${(bid.quantity / maxQuantity) * 100}%` }}
              />
              <span className="relative z-10 font-mono text-chart-1">{(bid.price * 100).toFixed(1)}¢</span>
              <span className="relative z-10 text-center font-mono text-muted-foreground">
                {bid.quantity.toFixed(2)}
              </span>
              <span className="relative z-10 text-right font-mono text-muted-foreground">
                {(bid.quantity * bid.price).toFixed(2)}
              </span>
            </div>
          ))
        ) : (
          <div className="py-2 text-center text-xs text-muted-foreground">No bids</div>
        )}
      </div>
    </div>
  )
}

export function OrderBook({ marketId }: OrderBookProps) {
  const { orderBook, isLoading } = useOrderBook(marketId)

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Order Book</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="YES">
          <TabsList className="mb-4 grid w-full grid-cols-2">
            <TabsTrigger
              value="YES"
              className="data-[state=active]:bg-chart-1 data-[state=active]:text-chart-1-foreground"
            >
              YES
            </TabsTrigger>
            <TabsTrigger
              value="NO"
              className="data-[state=active]:bg-chart-2 data-[state=active]:text-chart-2-foreground"
            >
              NO
            </TabsTrigger>
          </TabsList>
          <TabsContent value="YES">
            <OrderBookSide bids={orderBook?.yes_bids || []} asks={orderBook?.yes_asks || []} side="YES" />
          </TabsContent>
          <TabsContent value="NO">
            <OrderBookSide bids={orderBook?.no_bids || []} asks={orderBook?.no_asks || []} side="NO" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
