import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { OrderBook, OrderBookEntry } from "@/lib/db/types"

// GET /api/markets/[id]/orderbook
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  try {
    // Get aggregated order book data
    const orders = await sql<
      {
        side: string
        direction: string
        price: number
        total_quantity: number
        order_count: number
      }[]
    >`
      SELECT 
        side,
        direction,
        price,
        SUM(quantity - filled_quantity) as total_quantity,
        COUNT(*) as order_count
      FROM orders
      WHERE market_id = ${id}
        AND status IN ('open', 'partial')
        AND quantity > filled_quantity
      GROUP BY side, direction, price
      ORDER BY price DESC
    `

    const orderBook: OrderBook = {
      yes_bids: [],
      yes_asks: [],
      no_bids: [],
      no_asks: [],
    }

    for (const order of orders) {
      const entry: OrderBookEntry = {
        price: Number(order.price),
        quantity: Number(order.total_quantity),
        order_count: Number(order.order_count),
      }

      if (order.side === "YES" && order.direction === "buy") {
        orderBook.yes_bids.push(entry)
      } else if (order.side === "YES" && order.direction === "sell") {
        orderBook.yes_asks.push(entry)
      } else if (order.side === "NO" && order.direction === "buy") {
        orderBook.no_bids.push(entry)
      } else if (order.side === "NO" && order.direction === "sell") {
        orderBook.no_asks.push(entry)
      }
    }

    // Sort: bids descending, asks ascending
    orderBook.yes_bids.sort((a, b) => b.price - a.price)
    orderBook.yes_asks.sort((a, b) => a.price - b.price)
    orderBook.no_bids.sort((a, b) => b.price - a.price)
    orderBook.no_asks.sort((a, b) => a.price - b.price)

    return NextResponse.json(orderBook)
  } catch (error) {
    console.error("Error fetching orderbook:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
