import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET /api/markets/[id]/multi-outcome - Get outcomes for a multi-outcome market
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const outcomes = await sql<Array<{
      id: string
      label: string
      description: string | null
      current_price: number
      total_shares: number
      is_winner: boolean
      sort_order: number
    }>>`
      SELECT * FROM market_outcomes
      WHERE market_id = ${id}::uuid
      ORDER BY sort_order ASC
    `

    return NextResponse.json({ outcomes })
  } catch (error) {
    console.error("Error fetching multi-outcome options:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets/multi-outcome - Create multi-outcome market
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      category_slug,
      resolution_source,
      resolution_date,
      creator_address,
      outcomes,
    } = body as {
      title: string
      description?: string
      category_slug: string
      resolution_source: string
      resolution_date: string
      creator_address: string
      outcomes: Array<{ label: string; description?: string }>
    }

    if (!title || !outcomes || outcomes.length < 3) {
      return NextResponse.json(
        { error: "Multi-outcome market must have at least 3 outcomes" },
        { status: 400 }
      )
    }

    // Get or create user
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address)
      VALUES (${creator_address.toLowerCase()})
      ON CONFLICT (wallet_address) DO UPDATE SET updated_at = NOW()
      RETURNING id
    `
    const userId = users[0].id

    // Get category
    const categories = await sql<{ id: string }[]>`
      SELECT id FROM categories WHERE slug = ${category_slug}
    `
    const categoryId = categories[0]?.id || null

    // Create market
    const markets = await sql<Array<{ id: string }>>`
      INSERT INTO markets (
        title, description, category_id, creator_id,
        resolution_source, resolution_date, status, market_type
      )
      VALUES (
        ${title}, ${description || null}, ${categoryId}, ${userId},
        ${resolution_source}, ${resolution_date}, 'pending', 'multi_outcome'
      )
      RETURNING id
    `

    const marketId = markets[0].id

    // Create outcomes
    const initialPrice = 1 / outcomes.length // Equal probability
    for (let i = 0; i < outcomes.length; i++) {
      await sql`
        INSERT INTO market_outcomes (market_id, label, description, current_price, sort_order)
        VALUES (${marketId}::uuid, ${outcomes[i].label}, ${outcomes[i].description || null}, ${initialPrice}, ${i})
      `
    }

    return NextResponse.json({ market_id: marketId }, { status: 201 })
  } catch (error) {
    console.error("Error creating multi-outcome market:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
