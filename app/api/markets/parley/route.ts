import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { MarketWithCategory } from "@/lib/db/types"

// GET /api/markets/parley - Get all parley markets
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const limit = Number.parseInt(searchParams.get("limit") || "20")

  try {
    // Get markets that are parley type
    const markets = await sql<MarketWithCategory[]>`
      SELECT DISTINCT
        m.*,
        c.name as category_name,
        c.slug as category_slug,
        u.wallet_address as creator_address,
        COUNT(DISTINCT pm.component_market_id) as component_count
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      LEFT JOIN users u ON m.creator_id = u.id
      LEFT JOIN parley_markets pm ON m.id = pm.parent_market_id
      WHERE m.market_type = 'parley'
        AND m.status = 'active'
      GROUP BY m.id, c.name, c.slug, u.wallet_address
      ORDER BY m.total_volume DESC
      LIMIT ${limit}
    `

    return NextResponse.json({ markets })
  } catch (error) {
    console.error("Error fetching parley markets:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets/parley - Create a parley market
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
      component_markets,
    } = body as {
      title: string
      description?: string
      category_slug: string
      resolution_source: string
      resolution_date: string
      creator_address: string
      component_markets: Array<{ market_id: string; required_outcome: boolean }>
    }

    if (!title || !component_markets || component_markets.length < 2) {
      return NextResponse.json(
        { error: "Parley must have at least 2 component markets" },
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

    // Create parent market
    const markets = await sql<MarketWithCategory[]>`
      INSERT INTO markets (
        title, description, category_id, creator_id,
        resolution_source, resolution_date, status, market_type
      )
      VALUES (
        ${title}, ${description || null}, ${categoryId}, ${userId},
        ${resolution_source}, ${resolution_date}, 'pending', 'parley'
      )
      RETURNING *
    `

    const parentMarket = markets[0]

    // Create parley components
    for (let i = 0; i < component_markets.length; i++) {
      const component = component_markets[i]
      await sql`
        INSERT INTO parley_markets (parent_market_id, component_market_id, required_outcome, sort_order)
        VALUES (${parentMarket.id}::uuid, ${component.market_id}::uuid, ${component.required_outcome}, ${i})
      `
    }

    return NextResponse.json(parentMarket, { status: 201 })
  } catch (error) {
    console.error("Error creating parley market:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
