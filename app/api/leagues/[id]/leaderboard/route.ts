import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { LeagueParticipant } from "@/lib/db/types"

// GET /api/leagues/[id]/leaderboard - Get leaderboard for a league
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Get participants with user info, ordered by points
    const participants = await sql<LeagueParticipant[]>`
      SELECT 
        lp.*,
        u.wallet_address,
        u.username,
        u.display_name,
        u.avatar_url,
        ROW_NUMBER() OVER (ORDER BY lp.total_points DESC, lp.correct_predictions DESC) as rank
      FROM league_participants lp
      JOIN users u ON lp.user_id = u.id
      WHERE lp.league_id = ${id}::uuid
      ORDER BY lp.total_points DESC, lp.correct_predictions DESC
      LIMIT 100
    `

    return NextResponse.json({ leaderboard: participants })
  } catch (error) {
    console.error("Error fetching leaderboard:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
