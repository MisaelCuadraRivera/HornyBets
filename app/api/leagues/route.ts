import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { League, LeagueParticipant } from "@/lib/db/types"

// GET /api/leagues - Get all leagues
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const status = searchParams.get("status") // 'upcoming', 'active', 'finished'

  try {
    let query = sql<League[]>`
      SELECT l.*,
        COUNT(DISTINCT lp.id) as participants_count
      FROM leagues l
      LEFT JOIN league_participants lp ON l.id = lp.league_id
      WHERE 1=1
    `

    if (status) {
      query = sql<League[]>`
        ${query}
        AND l.status = ${status}
      `
    }

    query = sql<League[]>`
      ${query}
      GROUP BY l.id
      ORDER BY 
        CASE WHEN l.status = 'active' THEN 1
             WHEN l.status = 'upcoming' THEN 2
             ELSE 3 END,
        l.start_date DESC
    `

    const leagues = await query

    // Get participant counts
    const leaguesWithCounts = await Promise.all(
      leagues.map(async (league) => {
        const count = await sql<{ count: number }[]>`
          SELECT COUNT(*) as count
          FROM league_participants
          WHERE league_id = ${league.id}::uuid
        `
        return {
          ...league,
          participants_count: Number(count[0]?.count || 0),
        }
      })
    )

    return NextResponse.json({ leagues: leaguesWithCounts })
  } catch (error) {
    console.error("Error fetching leagues:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/leagues - Create a new league
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      start_date,
      end_date,
      prize_pool,
      entry_fee,
      max_participants,
      banner_image,
    } = body as {
      name: string
      description?: string
      start_date: string
      end_date: string
      prize_pool?: number
      entry_fee?: number
      max_participants?: number
      banner_image?: string
    }

    if (!name || !start_date || !end_date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const leagues = await sql<League[]>`
      INSERT INTO leagues (
        name, description, start_date, end_date,
        prize_pool, entry_fee, max_participants, banner_image, status
      )
      VALUES (
        ${name}, ${description || null}, ${start_date}, ${end_date},
        ${prize_pool || 0}, ${entry_fee || 0}, ${max_participants || 1000},
        ${banner_image || null}, 'upcoming'
      )
      RETURNING *
    `

    return NextResponse.json(leagues[0], { status: 201 })
  } catch (error) {
    console.error("Error creating league:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
