import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { LeagueParticipant } from "@/lib/db/types"

// POST /api/leagues/[id]/join - Join a league
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { wallet_address } = body as { wallet_address: string }

    if (!wallet_address) {
      return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
    }

    // Get or create user
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address)
      VALUES (${wallet_address.toLowerCase()})
      ON CONFLICT (wallet_address) DO UPDATE SET updated_at = NOW()
      RETURNING id
    `
    const userId = users[0].id

    // Check league exists and is joinable
    const leagues = await sql<{ status: string; entry_fee: number; max_participants: number }[]>`
      SELECT status, entry_fee, max_participants FROM leagues WHERE id = ${id}::uuid
    `

    if (leagues.length === 0) {
      return NextResponse.json({ error: "League not found" }, { status: 404 })
    }

    const league = leagues[0]

    if (league.status !== "upcoming" && league.status !== "active") {
      return NextResponse.json({ error: "League is not accepting participants" }, { status: 400 })
    }

    // Check if already joined
    const existing = await sql<{ id: string }[]>`
      SELECT id FROM league_participants 
      WHERE league_id = ${id}::uuid AND user_id = ${userId}
    `

    if (existing.length > 0) {
      return NextResponse.json({ error: "Already joined this league" }, { status: 400 })
    }

    // Check participant limit
    const participantCount = await sql<{ count: number }[]>`
      SELECT COUNT(*) as count FROM league_participants WHERE league_id = ${id}::uuid
    `

    if (Number(participantCount[0]?.count || 0) >= league.max_participants) {
      return NextResponse.json({ error: "League is full" }, { status: 400 })
    }

    // Join league
    const participants = await sql<LeagueParticipant[]>`
      INSERT INTO league_participants (league_id, user_id)
      VALUES (${id}::uuid, ${userId})
      RETURNING *
    `

    // Update league prize pool if entry fee
    if (league.entry_fee > 0) {
      await sql`
        UPDATE leagues 
        SET prize_pool = prize_pool + ${league.entry_fee}
        WHERE id = ${id}::uuid
      `
    }

    return NextResponse.json(participants[0], { status: 201 })
  } catch (error) {
    console.error("Error joining league:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
