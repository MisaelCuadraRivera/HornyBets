"use client"

import { usePositions } from "@/lib/hooks/use-trading"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import { calculatePnL } from "@/lib/trading/price-calculator"

interface PositionsTableProps {
  walletAddress: string | null
}

export function PositionsTable({ walletAddress }: PositionsTableProps) {
  const { positions, isLoading } = usePositions(walletAddress)

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    )
  }

  if (!walletAddress) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Connect your wallet to view positions</p>
        </CardContent>
      </Card>
    )
  }

  if (positions.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No open positions</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Open Positions</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Market</TableHead>
              <TableHead>Position</TableHead>
              <TableHead className="text-right">Shares</TableHead>
              <TableHead className="text-right">Avg Price</TableHead>
              <TableHead className="text-right">Current</TableHead>
              <TableHead className="text-right">P&L</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {positions.map((position) => {
              const hasYes = Number(position.yes_shares) > 0
              const hasNo = Number(position.no_shares) > 0

              const yesShares = Number(position.yes_shares)
              const noShares = Number(position.no_shares)
              const yesCost = Number(position.yes_cost_basis)
              const noCost = Number(position.no_cost_basis)

              const yesAvg = yesShares > 0 ? yesCost / yesShares : 0
              const noAvg = noShares > 0 ? noCost / noShares : 0

              const yesPnL = hasYes ? calculatePnL(yesShares, yesCost, position.yes_price) : null
              const noPnL = hasNo ? calculatePnL(noShares, noCost, position.no_price) : null

              return (
                <>
                  {hasYes && (
                    <TableRow key={`${position.id}-yes`}>
                      <TableCell>
                        <Link href={`/markets/${position.market_id}`} className="font-medium hover:text-primary">
                          {position.market_title}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-chart-1 text-chart-1-foreground">YES</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">{yesShares.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-mono">{(yesAvg * 100).toFixed(1)}¢</TableCell>
                      <TableCell className="text-right font-mono">{(position.yes_price * 100).toFixed(1)}¢</TableCell>
                      <TableCell
                        className={`text-right font-mono ${
                          yesPnL && yesPnL.unrealizedPnL >= 0 ? "text-chart-1" : "text-chart-2"
                        }`}
                      >
                        {yesPnL ? `${yesPnL.unrealizedPnL >= 0 ? "+" : ""}$${yesPnL.unrealizedPnL.toFixed(2)}` : "-"}
                      </TableCell>
                    </TableRow>
                  )}
                  {hasNo && (
                    <TableRow key={`${position.id}-no`}>
                      <TableCell>
                        <Link href={`/markets/${position.market_id}`} className="font-medium hover:text-primary">
                          {position.market_title}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-chart-2 text-chart-2-foreground">NO</Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono">{noShares.toFixed(2)}</TableCell>
                      <TableCell className="text-right font-mono">{(noAvg * 100).toFixed(1)}¢</TableCell>
                      <TableCell className="text-right font-mono">{(position.no_price * 100).toFixed(1)}¢</TableCell>
                      <TableCell
                        className={`text-right font-mono ${
                          noPnL && noPnL.unrealizedPnL >= 0 ? "text-chart-1" : "text-chart-2"
                        }`}
                      >
                        {noPnL ? `${noPnL.unrealizedPnL >= 0 ? "+" : ""}$${noPnL.unrealizedPnL.toFixed(2)}` : "-"}
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
