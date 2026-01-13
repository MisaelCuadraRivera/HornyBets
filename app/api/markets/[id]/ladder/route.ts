import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { LadderOption } from "@/lib/db/types"

// GET /api/markets/[id]/ladder - Get ladder options for a market
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const options = await sql<LadderOption[]>`
      SELECT * FROM ladder_options
      WHERE market_id = ${id}::uuid
      ORDER BY sort_order ASC
    `

    return NextResponse.json({ options })
  } catch (error) {
    console.error("Error fetching ladder options:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets/[id]/ladder - Create ladder options for a market
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { options } = body as { options: Array<{ label: string; min_value?: number; max_value?: number; sort_order: number }> }

    if (!options || !Array.isArray(options)) {
      return NextResponse.json({ error: "Options array required" }, { status: 400 })
    }

    // Delete existing options
    await sql`DELETE FROM ladder_options WHERE market_id = ${id}::uuid`

    // Insert new options
    const createdOptions: LadderOption[] = []
    for (const opt of options) {
      const result = await sql<LadderOption[]>`
        INSERT INTO ladder_options (market_id, label, min_value, max_value, sort_order, current_price)
        VALUES (${id}::uuid, ${opt.label}, ${opt.min_value || null}, ${opt.max_value || null}, ${opt.sort_order}, 0.1)
        RETURNING *
      `
      createdOptions.push(result[0])
    }

    return NextResponse.json({ options: createdOptions }, { status: 201 })
  } catch (error) {
    console.error("Error creating ladder options:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
