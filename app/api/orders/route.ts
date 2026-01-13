import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { Order, PlaceOrderRequest } from "@/lib/db/types"

// GET /api/orders?wallet=0x...&market_id=...
export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get("wallet")
  const marketId = request.nextUrl.searchParams.get("market_id")
  const status = request.nextUrl.searchParams.get("status")

  if (!wallet) {
    return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
  }

  try {
    const orders = await sql<Order[]>`
      SELECT o.* 
      FROM orders o
      JOIN users u ON o.user_id = u.id
      WHERE u.wallet_address = ${wallet.toLowerCase()}
        AND (${marketId}::uuid IS NULL OR o.market_id = ${marketId}::uuid)
        AND (${status}::text IS NULL OR o.status = ${status})
      ORDER BY o.created_at DESC
    `

    return NextResponse.json(orders)
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/orders - Place new order
export async function POST(request: NextRequest) {
  try {
    const body: PlaceOrderRequest = await request.json()

    const { market_id, wallet_address, side, order_type, direction, price, quantity } = body

    if (!market_id || !wallet_address || !side || !order_type || !direction || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (price <= 0 || price >= 1) {
      return NextResponse.json({ error: "Price must be between 0 and 1" }, { status: 400 })
    }

    // Get or create user
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address)
      VALUES (${wallet_address.toLowerCase()})
      ON CONFLICT (wallet_address) DO UPDATE SET updated_at = NOW()
      RETURNING id
    `
    const userId = users[0].id

    // Verify market exists and is active
    const markets = await sql<{ status: string }[]>`
      SELECT status FROM markets WHERE id = ${market_id}
    `

    if (markets.length === 0) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 })
    }

    if (markets[0].status !== "active") {
      return NextResponse.json({ error: "Market is not active" }, { status: 400 })
    }

    // Create order
    const orders = await sql<Order[]>`
      INSERT INTO orders (
        market_id, user_id, side, order_type, direction, price, quantity
      )
      VALUES (
        ${market_id}, ${userId}, ${side}, ${order_type}, ${direction}, ${price}, ${quantity}
      )
      RETURNING *
    `

    return NextResponse.json(orders[0], { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
