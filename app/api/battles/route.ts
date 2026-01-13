import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { PredictionBattle } from "@/lib/db/types"

// GET /api/battles - Get all prediction battles
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const challengerId = searchParams.get("challenger_id")
  const marketId = searchParams.get("market_id")
  const status = searchParams.get("status") // 'active', 'finished'

  try {
    let query = sql<PredictionBattle[]>`
      SELECT pb.*, 
        u.wallet_address as challenger_address,
        u.username as challenger_username,
        u.display_name as challenger_display_name,
        m.title as market_title
      FROM prediction_battles pb
      JOIN users u ON pb.challenger_id = u.id
      JOIN markets m ON pb.market_id = m.id
      WHERE 1=1
    `

    if (challengerId) {
      query = sql<PredictionBattle[]>`
        ${query}
        AND pb.challenger_id = ${challengerId}::uuid
      `
    }

    if (marketId) {
      query = sql<PredictionBattle[]>`
        ${query}
        AND pb.market_id = ${marketId}::uuid
      `
    }

    if (status === "active") {
      query = sql<PredictionBattle[]>`
        ${query}
        AND pb.challenger_won IS NULL
      `
    } else if (status === "finished") {
      query = sql<PredictionBattle[]>`
        ${query}
        AND pb.challenger_won IS NOT NULL
      `
    }

    query = sql<PredictionBattle[]>`
      ${query}
      ORDER BY pb.created_at DESC
    `

    const battles = await query

    return NextResponse.json({ battles })
  } catch (error) {
    console.error("Error fetching battles:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/battles - Create a new prediction battle
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { market_id, challenger_address, challenger_prediction, stake_amount } = body as {
      market_id: string
      challenger_address: string
      challenger_prediction: number
      stake_amount?: number
    }

    if (!market_id || !challenger_address || challenger_prediction === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (challenger_prediction < 0 || challenger_prediction > 1) {
      return NextResponse.json({ error: "Prediction must be between 0 and 1" }, { status: 400 })
    }

    // Get or create user
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address)
      VALUES (${challenger_address.toLowerCase()})
      ON CONFLICT (wallet_address) DO UPDATE SET updated_at = NOW()
      RETURNING id
    `
    const userId = users[0].id

    // Get market current price (crowd prediction)
    const markets = await sql<{ yes_price: number; status: string }[]>`
      SELECT yes_price, status FROM markets WHERE id = ${market_id}::uuid
    `

    if (markets.length === 0) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 })
    }

    if (markets[0].status !== "active") {
      return NextResponse.json({ error: "Market must be active" }, { status: 400 })
    }

    const crowdPrediction = markets[0].yes_price

    // Create battle
    const battles = await sql<PredictionBattle[]>`
      INSERT INTO prediction_battles (
        market_id, challenger_id, challenger_prediction, 
        crowd_prediction, stake_amount
      )
      VALUES (
        ${market_id}::uuid, ${userId}, ${challenger_prediction},
        ${crowdPrediction}, ${stake_amount || 0}
      )
      RETURNING *
    `

    return NextResponse.json(battles[0], { status: 201 })
  } catch (error) {
    console.error("Error creating battle:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
