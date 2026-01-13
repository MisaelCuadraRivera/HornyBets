"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useWallet } from "@/lib/wallet/context"
import { Loader2, AlertCircle, Wallet, Target, Users } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { ClosestWinsTicket } from "@/lib/db/types"

interface ClosestWinsPanelProps {
  marketId: string
  tickets: ClosestWinsTicket[]
  stats?: { count: number; avg_value: number }
}

export function ClosestWinsPanel({ marketId, tickets, stats }: ClosestWinsPanelProps) {
  const [predictedValue, setPredictedValue] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { address, isConnected, connect } = useWallet()

  // Calculate ticket price (fixed for now, could be dynamic)
  const ticketPrice = 10 // $10 per ticket

  // Get closest predictions (top 5)
  const sortedTickets = [...tickets].sort((a, b) => {
    // Sort by how close they are to the average
    const avg = stats?.avg_value || 0
    const distA = Math.abs(a.predicted_value - avg)
    const distB = Math.abs(b.predicted_value - avg)
    return distA - distB
  })

  const handleBuyTicket = async () => {
    if (!predictedValue || !address) return

    setIsSubmitting(true)
    setError(null)

    try {
      const res = await fetch(`/api/markets/${marketId}/closest-wins`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wallet_address: address,
          predicted_value: Number(predictedValue),
          ticket_price: ticketPrice,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Failed to buy ticket")
      }

      setPredictedValue("")
      // Refresh page or update state
      window.location.reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Target className="h-4 w-4 text-fire-orange" />
          Comprar Ticket
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-fire-orange/10 border border-fire-orange/20 p-3">
          <p className="text-sm text-muted-foreground mb-2">
            Ingresa tu predicción. El ticket más cercano al resultado real gana todo el pozo.
          </p>
          {stats && stats.count > 0 && (
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {stats.count} tickets
              </span>
              <span>Promedio: {stats.avg_value.toLocaleString()}</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="prediction">Tu Predicción</Label>
          <Input
            id="prediction"
            type="number"
            placeholder="Ej: 1000, 50000, etc."
            value={predictedValue}
            onChange={(e) => setPredictedValue(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>

        <div className="space-y-2 rounded-lg bg-secondary p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Precio del ticket</span>
            <span className="font-mono">${ticketPrice}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <span className="text-muted-foreground">Pozo total</span>
            <span className="font-mono text-fire-orange">
              ${((stats?.count || 0) * ticketPrice + ticketPrice).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Top Predictions */}
        {sortedTickets.length > 0 && (
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Predicciones Actuales (Top 5)</Label>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {sortedTickets.slice(0, 5).map((ticket, idx) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between text-xs p-2 rounded bg-secondary/50"
                >
                  <span className="text-muted-foreground">#{idx + 1}</span>
                  <span className="font-mono">{ticket.predicted_value.toLocaleString()}</span>
                  <span className="text-muted-foreground text-[10px]">
                    {ticket.wallet_address?.slice(0, 6)}...
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isConnected ? (
          <Button className="w-full" size="lg" onClick={connect}>
            <Wallet className="mr-2 h-4 w-4" />
            Conectar Wallet para Comprar
          </Button>
        ) : (
          <Button
            className="w-full"
            size="lg"
            onClick={handleBuyTicket}
            disabled={isSubmitting || !predictedValue}
          >
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Comprar Ticket - ${ticketPrice}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
