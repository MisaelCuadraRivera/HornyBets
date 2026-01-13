import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { MarketWithCategory } from "@/lib/db/types"

// GET /api/markets/[id]
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  try {
    const markets = await sql<MarketWithCategory[]>`
      SELECT 
        m.*,
        c.name as category_name,
        c.slug as category_slug,
        u.wallet_address as creator_address
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      LEFT JOIN users u ON m.creator_id = u.id
      WHERE m.id = ${id}
    `

    if (markets.length === 0) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 })
    }

    return NextResponse.json(markets[0])
  } catch (error) {
    console.error("Error fetching market:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// PATCH /api/markets/[id] - Update market (status, contract address, etc.)
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  try {
    const body = await request.json()
    const { contract_address, status, outcome } = body

    const updates: string[] = []
    const values: unknown[] = []

    if (contract_address !== undefined) {
      updates.push(`contract_address = $${values.length + 1}`)
      values.push(contract_address)
    }

    if (status !== undefined) {
      updates.push(`status = $${values.length + 1}`)
      values.push(status)

      if (status === "resolved") {
        updates.push(`resolved_at = NOW()`)
        updates.push(`dispute_deadline = NOW() + INTERVAL '48 hours'`)
      }
    }

    if (outcome !== undefined) {
      updates.push(`outcome = $${values.length + 1}`)
      values.push(outcome)
    }

    if (updates.length === 0) {
      return NextResponse.json({ error: "No updates provided" }, { status: 400 })
    }

    updates.push("updated_at = NOW()")
    values.push(id)

    const query = `
      UPDATE markets 
      SET ${updates.join(", ")}
      WHERE id = $${values.length}
      RETURNING *
    `

    const result = await sql(query, values)

    if (result.length === 0) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error updating market:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
