"use client"

import { Header } from "@/components/layout/header"
import { PositionsTable } from "@/components/portfolio/positions-table"
import { OrdersTable } from "@/components/portfolio/orders-table"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Wallet, TrendingUp, TrendingDown, Briefcase, Flame } from "lucide-react"
import { useWallet } from "@/lib/wallet/context"
import { usePositions } from "@/lib/hooks/use-trading"

export default function PortfolioPage() {
  const { address, isConnected, connect } = useWallet()
  const { positions } = usePositions(address)

  const totalValue = positions.reduce((sum, p) => {
    const yesValue = Number(p.yes_shares) * p.yes_price
    const noValue = Number(p.no_shares) * p.no_price
    return sum + yesValue + noValue
  }, 0)

  const unrealizedPnL = positions.reduce((sum, p) => {
    const yesValue = Number(p.yes_shares) * p.yes_price
    const noValue = Number(p.no_shares) * p.no_price
    const yesCost = Number(p.yes_cost_basis)
    const noCost = Number(p.no_cost_basis)
    return sum + (yesValue - yesCost) + (noValue - noCost)
  }, 0)

  const openPositionsCount = positions.filter((p) => Number(p.yes_shares) > 0 || Number(p.no_shares) > 0).length

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Portafolio</h1>
          <p className="mt-2 text-muted-foreground">Administra tus posiciones y órdenes abiertas.</p>
        </div>

        {!isConnected ? (
          <Card className="neon-border">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-fire-orange/20">
                <Wallet className="h-10 w-10 text-primary" />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-foreground">Conecta tu Wallet</h2>
              <p className="mb-6 max-w-sm text-center text-muted-foreground">
                Conecta tu wallet para ver tus posiciones, órdenes abiertas e historial de trades.
              </p>
              <Button onClick={connect} className="bg-gradient-to-r from-primary to-fire-orange">
                <Wallet className="mr-2 h-4 w-4" />
                Conectar Wallet
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Resumen del portafolio */}
            <div className="grid gap-4 sm:grid-cols-4">
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Briefcase className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">Valor del Portafolio</p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">${totalValue.toFixed(2)}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${unrealizedPnL >= 0 ? "bg-neon-green/10" : "bg-destructive/10"}`}
                    >
                      {unrealizedPnL >= 0 ? (
                        <TrendingUp className="h-5 w-5 text-neon-green" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">P&L No Realizado</p>
                  </div>
                  <p className={`text-2xl font-bold ${unrealizedPnL >= 0 ? "text-neon-green" : "text-destructive"}`}>
                    {unrealizedPnL >= 0 ? "+" : ""}${unrealizedPnL.toFixed(2)}
                  </p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fire-orange/10">
                      <Flame className="h-5 w-5 text-fire-orange" />
                    </div>
                    <p className="text-sm text-muted-foreground">Posiciones Abiertas</p>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{openPositionsCount}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric-blue/10">
                      <Wallet className="h-5 w-5 text-electric-blue" />
                    </div>
                    <p className="text-sm text-muted-foreground">Wallet</p>
                  </div>
                  <p className="text-lg font-mono text-foreground">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </CardContent>
              </Card>
            </div>

            <PositionsTable walletAddress={address} />
            <OrdersTable walletAddress={address} />
          </div>
        )}
      </main>
    </div>
  )
}
