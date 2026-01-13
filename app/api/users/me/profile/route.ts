import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verifyAuthToken } from "@/lib/auth/token"
import { sql } from "@/lib/db"
import type { UserProfile } from "@/lib/db/types"

// GET /api/users/me/profile - Get authenticated user's profile
export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth_token")?.value
    if (!token) {
      return NextResponse.json({ error: "No autenticado" }, { status: 401 })
    }

    const payload = verifyAuthToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Token inválido" }, { status: 401 })
    }

    // Get user with stats
    const users = await sql<UserProfile[]>`
      SELECT 
        u.*,
        (SELECT COUNT(*) FROM followers WHERE following_id = u.id) as followers_count,
        (SELECT COUNT(*) FROM followers WHERE follower_id = u.id) as following_count
      FROM users u
      WHERE u.wallet_address = ${payload.wallet_address.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })
    }

    const user = users[0]

    // Get user's markets
    const markets = await sql<Array<{ id: string; title: string; total_volume: number; status: string; created_at: Date }>>`
      SELECT id, title, total_volume, status, created_at
      FROM markets
      WHERE creator_id = ${user.id}
      ORDER BY created_at DESC
      LIMIT 20
    `

    // Get user's battles
    const battles = await sql<Array<{ 
      id: string
      market_id: string
      challenger_won: boolean | null
      stake_amount: number
      created_at: Date
    }>>`
      SELECT id, market_id, challenger_won, stake_amount, created_at
      FROM prediction_battles
      WHERE challenger_id = ${user.id}
      ORDER BY created_at DESC
      LIMIT 20
    `

    // Get user's achievements
    const achievements = await sql<Array<{ 
      id: string
      code: string
      name: string
      description: string | null
      icon_url: string | null
      rarity: string
      unlocked_at: Date 
    }>>`
      SELECT a.id, a.code, a.name, a.description, a.icon_url, a.rarity, ua.unlocked_at
      FROM user_achievements ua
      JOIN achievements a ON ua.achievement_id = a.id
      WHERE ua.user_id = ${user.id} AND ua.is_unlocked = TRUE
      ORDER BY ua.unlocked_at DESC
    `

    // Get user's positions/stats
    const stats = await sql<Array<{
      total_positions: number
      active_positions: number
      total_pnl: number
    }>>`
      SELECT 
        COUNT(*) as total_positions,
        COUNT(*) FILTER (WHERE EXISTS (
          SELECT 1 FROM markets m 
          WHERE m.id = p.market_id AND m.status = 'active'
        )) as active_positions,
        COALESCE(SUM(realized_pnl), 0) as total_pnl
      FROM positions p
      WHERE p.user_id = ${user.id}
    `

    return NextResponse.json({
      profile: user,
      markets,
      battles,
      achievements,
      stats: stats[0] || { total_positions: 0, active_positions: 0, total_pnl: 0 },
    })
  } catch (error) {
    console.error("Error fetching user profile:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
