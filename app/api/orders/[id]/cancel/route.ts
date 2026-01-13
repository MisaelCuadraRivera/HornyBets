import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { Order } from "@/lib/db/types"

// POST /api/orders/[id]/cancel
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  try {
    const { wallet_address } = await request.json()

    if (!wallet_address) {
      return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
    }

    // Verify ownership and cancel
    const result = await sql<Order[]>`
      UPDATE orders o
      SET status = 'cancelled', updated_at = NOW()
      FROM users u
      WHERE o.id = ${id}
        AND o.user_id = u.id
        AND u.wallet_address = ${wallet_address.toLowerCase()}
        AND o.status IN ('open', 'partial')
      RETURNING o.*
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Order not found or cannot be cancelled" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error cancelling order:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
