"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { usePlaceOrder } from "@/lib/hooks/use-trading"
import { useWallet } from "@/lib/wallet/context"
import { Loader2, AlertCircle, Wallet } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface TradePanelProps {
  marketId: string
  yesPrice: number
  noPrice: number
}

export function TradePanel({ marketId, yesPrice, noPrice }: TradePanelProps) {
  const [side, setSide] = useState<"YES" | "NO">("YES")
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [direction, setDirection] = useState<"buy" | "sell">("buy")
  const [quantity, setQuantity] = useState("")
  const [price, setPrice] = useState("")

  const { placeOrder, isSubmitting, error } = usePlaceOrder()
  const { address, isConnected, connect } = useWallet()

  const currentPrice = side === "YES" ? yesPrice : noPrice
  const effectivePrice = orderType === "market" ? currentPrice : Number(price) || currentPrice

  const estimatedCost = direction === "buy" ? (Number(quantity) || 0) * effectivePrice : 0
  const potentialPayout = direction === "buy" ? Number(quantity) || 0 : (Number(quantity) || 0) * effectivePrice

  const handleSubmit = async () => {
    if (!quantity || (orderType === "limit" && !price)) return
    if (!address) return

    try {
      await placeOrder({
        market_id: marketId,
        wallet_address: address,
        side,
        order_type: orderType,
        direction,
        price: effectivePrice,
        quantity: Number(quantity),
      })

      // Reset form on success
      setQuantity("")
      setPrice("")
    } catch (err) {
      // Error is handled by the hook
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Trade</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={side} onValueChange={(v) => setSide(v as "YES" | "NO")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger
              value="YES"
              className="data-[state=active]:bg-chart-1 data-[state=active]:text-chart-1-foreground"
            >
              YES {(yesPrice * 100).toFixed(1)}¢
            </TabsTrigger>
            <TabsTrigger
              value="NO"
              className="data-[state=active]:bg-chart-2 data-[state=active]:text-chart-2-foreground"
            >
              NO {(noPrice * 100).toFixed(1)}¢
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex gap-2">
          <Button
            variant={direction === "buy" ? "default" : "outline"}
            className="flex-1"
            onClick={() => setDirection("buy")}
          >
            Buy
          </Button>
          <Button
            variant={direction === "sell" ? "destructive" : "outline"}
            className="flex-1"
            onClick={() => setDirection("sell")}
          >
            Sell
          </Button>
        </div>

        <Tabs value={orderType} onValueChange={(v) => setOrderType(v as "market" | "limit")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="market">Market</TabsTrigger>
            <TabsTrigger value="limit">Limit</TabsTrigger>
          </TabsList>
        </Tabs>

        {orderType === "limit" && (
          <div className="space-y-2">
            <Label htmlFor="price">Price (¢)</Label>
            <Input
              id="price"
              type="number"
              placeholder="Enter price (1-99)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="1"
              max="99"
              step="0.1"
            />
            <Slider
              value={[Number(price) || currentPrice * 100]}
              onValueChange={([v]) => setPrice((v / 100).toString())}
              min={1}
              max={99}
              step={0.5}
              className="py-2"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="quantity">Shares</Label>
          <Input
            id="quantity"
            type="number"
            placeholder="Enter quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="0.01"
            step="0.01"
          />
        </div>

        <div className="space-y-2 rounded-lg bg-secondary p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Price per share</span>
            <span className="font-mono">{(effectivePrice * 100).toFixed(1)}¢</span>
          </div>
          {direction === "buy" ? (
            <>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Est. cost</span>
                <span className="font-mono">${estimatedCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="text-muted-foreground">Potential payout</span>
                <span className="font-mono text-chart-1">${potentialPayout.toFixed(2)}</span>
              </div>
            </>
          ) : (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Est. proceeds</span>
              <span className="font-mono">${potentialPayout.toFixed(2)}</span>
            </div>
          )}
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isConnected ? (
          <Button className="w-full" size="lg" onClick={connect}>
            <Wallet className="mr-2 h-4 w-4" />
            Connect Wallet to Trade
          </Button>
        ) : (
          <Button
            className="w-full"
            size="lg"
            onClick={handleSubmit}
            disabled={isSubmitting || !quantity || (orderType === "limit" && !price)}
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {direction === "buy" ? "Buy" : "Sell"} {side} Shares
          </Button>
        )}

        <p className="text-center text-xs text-muted-foreground">1% trading fee applies to all trades</p>
      </CardContent>
    </Card>
  )
}
