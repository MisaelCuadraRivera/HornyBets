"use client"

import { useOrders, usePlaceOrder } from "@/lib/hooks/use-trading"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, X } from "lucide-react"

interface OrdersTableProps {
  walletAddress: string | null
}

export function OrdersTable({ walletAddress }: OrdersTableProps) {
  const { orders, isLoading, mutate } = useOrders(walletAddress)
  const { cancelOrder, isSubmitting } = usePlaceOrder()

  const openOrders = orders.filter((o) => o.status === "open" || o.status === "partial")

  const handleCancel = async (orderId: string) => {
    if (!walletAddress) return
    try {
      await cancelOrder(orderId, walletAddress)
      mutate()
    } catch (err) {
      // Error handled by hook
    }
  }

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
          <p className="text-muted-foreground">Connect your wallet to view orders</p>
        </CardContent>
      </Card>
    )
  }

  if (openOrders.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No open orders</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Open Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Side</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Filled</TableHead>
              <TableHead className="text-right">Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {openOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <Badge
                    className={
                      order.side === "YES" ? "bg-chart-1 text-chart-1-foreground" : "bg-chart-2 text-chart-2-foreground"
                    }
                  >
                    {order.side}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className={order.direction === "buy" ? "text-chart-1" : "text-chart-2"}>
                    {order.direction.toUpperCase()}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono">{(Number(order.price) * 100).toFixed(1)}¢</TableCell>
                <TableCell className="text-right font-mono">{Number(order.quantity).toFixed(2)}</TableCell>
                <TableCell className="text-right font-mono">{Number(order.filled_quantity).toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={order.status === "partial" ? "secondary" : "outline"}>{order.status}</Badge>
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm" onClick={() => handleCancel(order.id)} disabled={isSubmitting}>
                    <X className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
