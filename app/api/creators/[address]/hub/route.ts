import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { CreatorHub, MarketWithCategory } from "@/lib/db/types"

// GET /api/creators/[address]/hub - Get creator hub
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await params

    // Get user
    const users = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE wallet_address = ${address.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "Creator not found" }, { status: 404 })
    }

    const userId = users[0].id

    // Get or create hub
    let hubs = await sql<CreatorHub[]>`
      SELECT ch.*, u.*
      FROM creator_hubs ch
      JOIN users u ON ch.user_id = u.id
      WHERE ch.user_id = ${userId}
    `

    if (hubs.length === 0) {
      // Create hub
      const newHubs = await sql<CreatorHub[]>`
        INSERT INTO creator_hubs (user_id, hub_name, description)
        VALUES (${userId}, 'Creator Hub', 'Market predictions hub')
        RETURNING *
      `
      hubs = newHubs
    }

    const hub = hubs[0]

    // Get creator's markets
    const markets = await sql<MarketWithCategory[]>`
      SELECT m.*, c.name as category_name, c.slug as category_slug
      FROM markets m
      LEFT JOIN categories c ON m.category_id = c.id
      WHERE m.creator_id = ${userId}
      ORDER BY m.created_at DESC
      LIMIT 50
    `

    // Calculate stats
    const stats = await sql<{
      total_volume: number
      total_markets: number
      resolved_markets: number
      correct_predictions: number
    }[]>`
      SELECT 
        COALESCE(SUM(m.total_volume), 0) as total_volume,
        COUNT(*) as total_markets,
        COUNT(*) FILTER (WHERE m.status = 'resolved') as resolved_markets,
        COUNT(*) FILTER (WHERE m.status = 'resolved' AND m.outcome = true) as correct_predictions
      FROM markets m
      WHERE m.creator_id = ${userId}
    `

    const accuracyRate =
      Number(stats[0]?.resolved_markets || 0) > 0
        ? (Number(stats[0]?.correct_predictions || 0) / Number(stats[0]?.resolved_markets || 0)) * 100
        : 0

    // Get followers count
    const followers = await sql<{ count: number }[]>`
      SELECT COUNT(*) as count FROM followers WHERE following_id = ${userId}
    `

    // Update hub stats
    await sql`
      UPDATE creator_hubs 
      SET 
        total_volume = ${stats[0]?.total_volume || 0},
        total_markets = ${Number(stats[0]?.total_markets || 0)},
        accuracy_rate = ${accuracyRate},
        followers_count = ${Number(followers[0]?.count || 0)}
      WHERE user_id = ${userId}
    `

    return NextResponse.json({
      hub: {
        ...hub,
        total_volume: stats[0]?.total_volume || 0,
        total_markets: Number(stats[0]?.total_markets || 0),
        accuracy_rate: accuracyRate,
        followers_count: Number(followers[0]?.count || 0),
      },
      markets,
      stats: {
        ...stats[0],
        accuracy_rate: accuracyRate,
        followers_count: Number(followers[0]?.count || 0),
      },
    })
  } catch (error) {
    console.error("Error fetching creator hub:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
