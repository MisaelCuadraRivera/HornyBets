"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { usePlaceOrder } from "@/lib/hooks/use-trading"
import { useWallet } from "@/lib/wallet/context"
import { Loader2, AlertCircle, Wallet } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { LadderOption } from "@/lib/db/types"

interface LadderTradePanelProps {
  marketId: string
  ladderOptions: LadderOption[]
}

export function LadderTradePanel({ marketId, ladderOptions }: LadderTradePanelProps) {
  const [selectedOption, setSelectedOption] = useState<LadderOption | null>(null)
  const [quantity, setQuantity] = useState("")
  const [direction, setDirection] = useState<"buy" | "sell">("buy")

  const { placeOrder, isSubmitting, error } = usePlaceOrder()
  const { address, isConnected, connect } = useWallet()

  // Normalizar valores numéricos para evitar errores con strings/undefined
  const normalizedOptions = ladderOptions.map((opt) => ({
    ...opt,
    sort_order: Number(opt.sort_order ?? 0),
    current_price: Number(opt.current_price ?? 0),
    total_shares: Number(opt.total_shares ?? 0),
    min_value: opt.min_value !== null ? Number(opt.min_value) : null,
    max_value: opt.max_value !== null ? Number(opt.max_value) : null,
  }))

  const sortedOptions = [...normalizedOptions].sort((a, b) => a.sort_order - b.sort_order)

  const handleSubmit = async () => {
    if (!selectedOption || !quantity || !address) return

    try {
      // For ladder markets, we treat each option as a separate "side"
      // We'll use the option ID as part of the side identifier
      await placeOrder({
        market_id: marketId,
        wallet_address: address,
        side: `LADDER_${selectedOption.id}` as any, // Custom side for ladder
        order_type: "market",
        direction,
        price: selectedOption.current_price,
        quantity: Number(quantity),
      })

      setQuantity("")
      setSelectedOption(null)
    } catch (err) {
      // Error is handled by the hook
    }
  }

  const estimatedCost = direction === "buy" ? (Number(quantity) || 0) * (selectedOption?.current_price || 0) : 0

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Trade Escalera</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Selecciona Rango</Label>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {sortedOptions.map((option) => {
              const isSelected = selectedOption?.id === option.id
              const pricePercent = (option.current_price * 100).toFixed(1)
              const totalShares = Number(option.total_shares ?? 0)

              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    isSelected
                      ? "border-electric-blue bg-electric-blue/10"
                      : "border-border hover:border-electric-blue/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`font-medium ${isSelected ? "text-electric-blue" : "text-foreground"}`}>
                        {option.label}
                      </p>
                      {option.min_value !== null && option.max_value !== null && (
                        <p className="text-xs text-muted-foreground">
                          {option.min_value.toLocaleString()} - {option.max_value.toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${isSelected ? "text-electric-blue" : "text-foreground"}`}>
                        {pricePercent}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {totalShares.toLocaleString()} shares
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {selectedOption && (
          <>
            <div className="flex gap-2">
              <Button
                variant={direction === "buy" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setDirection("buy")}
              >
                Comprar
              </Button>
              <Button
                variant={direction === "sell" ? "destructive" : "outline"}
                className="flex-1"
                onClick={() => setDirection("sell")}
              >
                Vender
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Cantidad de Shares</Label>
              <Input
                id="quantity"
                type="number"
                placeholder="Ingresa cantidad"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="0.01"
                step="0.01"
              />
            </div>

            <div className="space-y-2 rounded-lg bg-secondary p-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Precio por share</span>
                <span className="font-mono">{(selectedOption.current_price * 100).toFixed(1)}¢</span>
              </div>
              {direction === "buy" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Costo estimado</span>
                    <span className="font-mono">${estimatedCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="text-muted-foreground">Payout potencial</span>
                    <span className="font-mono text-electric-blue">${(Number(quantity) || 0).toFixed(2)}</span>
                  </div>
                </>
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
                Conectar Wallet para Tradear
              </Button>
            ) : (
              <Button
                className="w-full"
                size="lg"
                onClick={handleSubmit}
                disabled={isSubmitting || !quantity}
              >
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {direction === "buy" ? "Comprar" : "Vender"} {selectedOption.label}
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
