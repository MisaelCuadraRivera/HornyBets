import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { ClosestWinsTicket } from "@/lib/db/types"

// GET /api/markets/[id]/closest-wins - Get tickets for a closest wins market
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const tickets = await sql<ClosestWinsTicket[]>`
      SELECT cwt.*, u.wallet_address
      FROM closest_wins_tickets cwt
      JOIN users u ON cwt.user_id = u.id
      WHERE cwt.market_id = ${id}::uuid
      ORDER BY cwt.predicted_value ASC
    `

    // Get statistics
    const stats = await sql<{ count: number; total_value: number; avg_value: number }[]>`
      SELECT 
        COUNT(*) as count,
        SUM(predicted_value) as total_value,
        AVG(predicted_value) as avg_value
      FROM closest_wins_tickets
      WHERE market_id = ${id}::uuid
    `

    return NextResponse.json({
      tickets,
      stats: stats[0] || { count: 0, total_value: 0, avg_value: 0 },
    })
  } catch (error) {
    console.error("Error fetching closest wins tickets:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets/[id]/closest-wins - Buy a ticket
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { wallet_address, predicted_value, ticket_price } = body as {
      wallet_address: string
      predicted_value: number
      ticket_price: number
    }

    if (!wallet_address || predicted_value === undefined || !ticket_price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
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
    const markets = await sql<{ status: string; market_type: string }[]>`
      SELECT status, market_type FROM markets WHERE id = ${id}::uuid
    `

    if (markets.length === 0) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 })
    }

    if (markets[0].status !== "active") {
      return NextResponse.json({ error: "Market is not active" }, { status: 400 })
    }

    if (markets[0].market_type !== "closest_wins") {
      return NextResponse.json({ error: "Market is not a closest wins market" }, { status: 400 })
    }

    // Create ticket
    const tickets = await sql<ClosestWinsTicket[]>`
      INSERT INTO closest_wins_tickets (market_id, user_id, predicted_value, ticket_price)
      VALUES (${id}::uuid, ${userId}, ${predicted_value}, ${ticket_price})
      RETURNING *
    `

    // Update market volume
    await sql`
      UPDATE markets 
      SET total_volume = total_volume + ${ticket_price}, updated_at = NOW()
      WHERE id = ${id}::uuid
    `

    return NextResponse.json(tickets[0], { status: 201 })
  } catch (error) {
    console.error("Error creating closest wins ticket:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
