import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { UserProfile } from "@/lib/db/types"

// GET /api/users/[address]/profile - Get user profile
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await params

    // Get user with stats
    const users = await sql<UserProfile[]>`
      SELECT 
        u.*,
        (SELECT COUNT(*) FROM followers WHERE following_id = u.id) as followers_count,
        (SELECT COUNT(*) FROM followers WHERE follower_id = u.id) as following_count
      FROM users u
      WHERE u.wallet_address = ${address.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Get user's markets
    const markets = await sql<Array<{ id: string; title: string; total_volume: number; status: string }>>`
      SELECT id, title, total_volume, status
      FROM markets
      WHERE creator_id = ${users[0].id}
      ORDER BY created_at DESC
      LIMIT 10
    `

    // Get user's battles
    const battles = await sql<Array<{ id: string; market_id: string; challenger_won: boolean | null }>>`
      SELECT id, market_id, challenger_won
      FROM prediction_battles
      WHERE challenger_id = ${users[0].id}
      ORDER BY created_at DESC
      LIMIT 10
    `

    // Get user's achievements
    const achievements = await sql<Array<{ id: string; code: string; name: string; unlocked_at: Date }>>`
      SELECT a.id, a.code, a.name, ua.unlocked_at
      FROM user_achievements ua
      JOIN achievements a ON ua.achievement_id = a.id
      WHERE ua.user_id = ${users[0].id} AND ua.is_unlocked = TRUE
      ORDER BY ua.unlocked_at DESC
    `

    return NextResponse.json({
      profile: users[0],
      markets,
      battles,
      achievements,
    })
  } catch (error) {
    console.error("Error fetching user profile:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
