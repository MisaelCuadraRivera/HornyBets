import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET /api/achievements - Get user achievements
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const wallet = searchParams.get("wallet")

  if (!wallet) {
    return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
  }

  try {
    // Get user
    const users = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE wallet_address = ${wallet.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ achievements: [], unlocked: [] })
    }

    const userId = users[0].id

    // Get all achievements with user progress
    const achievements = await sql<Array<{
      id: string
      code: string
      name: string
      description: string | null
      rarity: string
      requirement_type: string | null
      requirement_value: number | null
      progress: number
      is_unlocked: boolean
      unlocked_at: Date | null
    }>>`
      SELECT 
        a.*,
        COALESCE(ua.progress, 0) as progress,
        COALESCE(ua.is_unlocked, FALSE) as is_unlocked,
        ua.unlocked_at
      FROM achievements a
      LEFT JOIN user_achievements ua ON a.id = ua.achievement_id AND ua.user_id = ${userId}
      ORDER BY a.rarity DESC, a.name ASC
    `

    const unlocked = achievements.filter((a) => a.is_unlocked)
    const locked = achievements.filter((a) => !a.is_unlocked)

    return NextResponse.json({
      achievements: [...unlocked, ...locked],
      unlocked_count: unlocked.length,
      total_count: achievements.length,
    })
  } catch (error) {
    console.error("Error fetching achievements:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
