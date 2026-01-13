import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { MarketWithCategory } from "@/lib/db/types"

// GET /api/markets/sentiment-battles - Get markets configured as sentiment battles
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const limit = Number.parseInt(searchParams.get("limit") || "20")

  try {
    // Markets that have both YES and NO sides with significant volume
    // This represents a "battle" between two narratives
    const markets = await sql<MarketWithCategory[]>`
      SELECT 
        m.*,
        c.name as category_name,
        c.slug as category_slug,
        u.wallet_address as creator_address,
        u.username as creator_username,
        -- Calculate battle intensity (how close YES/NO prices are)
        ABS(m.yes_price - m.no_price) as price_difference,
        -- Calculate narrative strength (volume on each side)
        (m.total_volume * m.yes_price) as yes_volume,
        (m.total_volume * m.no_price) as no_volume
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      LEFT JOIN users u ON m.creator_id = u.id
      WHERE m.status = 'active'
        AND m.total_volume > 1000 -- Minimum volume for battle
        AND ABS(m.yes_price - m.no_price) < 0.3 -- Close prices = intense battle
      ORDER BY m.total_volume DESC
      LIMIT ${limit}
    `

    return NextResponse.json({ markets })
  } catch (error) {
    console.error("Error fetching sentiment battles:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets/sentiment-battles - Create a sentiment battle market
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      yes_narrative,
      no_narrative,
      category_slug,
      resolution_source,
      resolution_date,
      creator_address,
    } = body as {
      title: string
      description?: string
      yes_narrative: string // "Esta narrativa va a ganar"
      no_narrative: string // "Esta narrativa NO va a ganar"
      category_slug: string
      resolution_source: string
      resolution_date: string
      creator_address: string
    }

    if (!title || !yes_narrative || !no_narrative || !resolution_source || !resolution_date || !creator_address) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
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

    // Create market with narratives in description
    const fullDescription = `${description || ""}\n\n📊 Narrativa SÍ: ${yes_narrative}\n📊 Narrativa NO: ${no_narrative}`

    const markets = await sql<MarketWithCategory[]>`
      INSERT INTO markets (
        title, description, category_id, creator_id,
        resolution_source, resolution_date, status, market_type
      )
      VALUES (
        ${title}, ${fullDescription}, ${categoryId}, ${userId},
        ${resolution_source}, ${resolution_date}, 'pending', 'creator'
      )
      RETURNING *
    `

    return NextResponse.json(markets[0], { status: 201 })
  } catch (error) {
    console.error("Error creating sentiment battle:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
