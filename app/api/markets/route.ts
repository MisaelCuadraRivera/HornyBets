import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { MarketWithCategory, CreateMarketRequest } from "@/lib/db/types"

// GET /api/markets
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const category = searchParams.get("category")
  const status = searchParams.get("status") || "active"
  const sort = searchParams.get("sort") || "volume"
  const limit = Number.parseInt(searchParams.get("limit") || "20")
  const offset = Number.parseInt(searchParams.get("offset") || "0")

  try {
    let orderBy = "m.total_volume DESC"
    if (sort === "newest") orderBy = "m.created_at DESC"
    if (sort === "ending") orderBy = "m.resolution_date ASC"
    if (sort === "liquidity") orderBy = "m.liquidity_usdc DESC"

    // Build query dynamically based on filters
    const markets = await sql<MarketWithCategory[]>`
      SELECT 
        m.*,
        c.name as category_name,
        c.slug as category_slug,
        u.wallet_address as creator_address
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      LEFT JOIN users u ON m.creator_id = u.id
      WHERE 
        (${status}::text IS NULL OR m.status = ${status})
        AND (${category}::text IS NULL OR c.slug = ${category})
      ORDER BY ${sql.unsafe(orderBy)}
      LIMIT ${limit}
      OFFSET ${offset}
    `

    // Get total count for pagination
    const countResult = await sql<{ count: number }[]>`
      SELECT COUNT(*) as count
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      WHERE 
        (${status}::text IS NULL OR m.status = ${status})
        AND (${category}::text IS NULL OR c.slug = ${category})
    `

    return NextResponse.json({
      markets,
      total: Number(countResult[0]?.count || 0),
      limit,
      offset,
    })
  } catch (error) {
    console.error("Error fetching markets:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/markets - Create new market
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
      market_type = "binary",
      is_flash = false,
      flash_duration_minutes,
      flash_end_time,
      ladder_options,
      multi_outcomes,
      target_value,
      target_unit,
    } = body

    if (!title || !category_slug || !creator_address) {
      return NextResponse.json({ error: "Missing required fields: title, category_slug, creator_address" }, { status: 400 })
    }

    // For non-flash markets, require resolution_source and resolution_date
    if (!is_flash && market_type !== "flash") {
      if (!resolution_source || !resolution_date) {
        return NextResponse.json({ error: "Missing required fields: resolution_source, resolution_date" }, { status: 400 })
      }
    }

    // Get or create user
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address)
      VALUES (${creator_address.toLowerCase()})
      ON CONFLICT (wallet_address) DO UPDATE SET updated_at = NOW()
      RETURNING id
    `
    const userId = users[0].id

    // Get category id
    const categories = await sql<{ id: string }[]>`
      SELECT id FROM categories WHERE slug = ${category_slug}
    `
    const categoryId = categories[0]?.id || null

    // Calculate resolution date for flash markets
    let finalResolutionDate = resolution_date
    let finalFlashEndTime = flash_end_time
    let finalFlashDuration = flash_duration_minutes

    if (is_flash || market_type === "flash") {
      if (!flash_duration_minutes || flash_duration_minutes < 5 || flash_duration_minutes > 60) {
        return NextResponse.json({ error: "Flash duration must be between 5 and 60 minutes" }, { status: 400 })
      }
      
      const startTime = new Date()
      const endTime = new Date(startTime.getTime() + flash_duration_minutes * 60 * 1000)
      finalResolutionDate = endTime.toISOString()
      finalFlashEndTime = endTime.toISOString()
      finalFlashDuration = flash_duration_minutes
    }

    // Create market
    const markets = await sql<MarketWithCategory[]>`
      INSERT INTO markets (
        title, description, category_id, creator_id, 
        resolution_source, resolution_date, status,
        market_type, is_flash, flash_duration_minutes, flash_end_time
      )
      VALUES (
        ${title}, 
        ${description || null}, 
        ${categoryId}, 
        ${userId},
        ${resolution_source || "Flash market - auto-resolved"}, 
        ${finalResolutionDate || new Date().toISOString()}, 
        'pending',
        ${market_type},
        ${is_flash || market_type === "flash"},
        ${finalFlashDuration || null},
        ${finalFlashEndTime || null}
      )
      RETURNING *
    `

    const market = markets[0]

    // Create ladder options if provided
    if (market_type === "ladder" && ladder_options && Array.isArray(ladder_options)) {
      const validOptions = ladder_options.filter((opt: any) => opt.label)
      if (validOptions.length > 0) {
        for (let i = 0; i < validOptions.length; i++) {
          const opt = validOptions[i]
          await sql`
            INSERT INTO ladder_options (market_id, label, min_value, max_value, sort_order)
            VALUES (${market.id}, ${opt.label}, ${opt.min_value || null}, ${opt.max_value || null}, ${i})
          `
        }
      }
    }

    // Create multi-outcome options if provided
    if (market_type === "multi_outcome" && multi_outcomes && Array.isArray(multi_outcomes)) {
      const validOutcomes = multi_outcomes.filter((outcome: any) => outcome.label)
      if (validOutcomes.length > 0) {
        for (let i = 0; i < validOutcomes.length; i++) {
          const outcome = validOutcomes[i]
          await sql`
            INSERT INTO market_outcomes (market_id, label, description, sort_order)
            VALUES (${market.id}, ${outcome.label}, ${outcome.description || null}, ${i})
          `
        }
      }
    }

    // Store closest wins target value in description or create a metadata field
    if (market_type === "closest_wins" && target_value) {
      const closestWinsDescription = `Target: ${target_value}${target_unit ? ` ${target_unit}` : ""}`
      await sql`
        UPDATE markets 
        SET description = COALESCE(description || '\n', '') || ${closestWinsDescription}
        WHERE id = ${market.id}
      `
    }

    // Fetch the complete market with category
    const completeMarket = await sql<MarketWithCategory[]>`
      SELECT 
        m.*,
        c.name as category_name,
        c.slug as category_slug,
        u.wallet_address as creator_address
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      LEFT JOIN users u ON m.creator_id = u.id
      WHERE m.id = ${market.id}
    `

    return NextResponse.json(completeMarket[0], { status: 201 })
  } catch (error) {
    console.error("Error creating market:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
