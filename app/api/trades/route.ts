import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { Trade } from "@/lib/db/types"

// GET /api/trades?market_id=...&wallet=...
export async function GET(request: NextRequest) {
  const marketId = request.nextUrl.searchParams.get("market_id")
  const wallet = request.nextUrl.searchParams.get("wallet")
  const limit = Number.parseInt(request.nextUrl.searchParams.get("limit") || "50")

  try {
    let trades: Trade[]

    if (wallet) {
      trades = await sql<Trade[]>`
        SELECT t.* 
        FROM trades t
        JOIN users buyer ON t.buyer_id = buyer.id
        JOIN users seller ON t.seller_id = seller.id
        WHERE (buyer.wallet_address = ${wallet.toLowerCase()} 
          OR seller.wallet_address = ${wallet.toLowerCase()})
          AND (${marketId}::uuid IS NULL OR t.market_id = ${marketId}::uuid)
        ORDER BY t.created_at DESC
        LIMIT ${limit}
      `
    } else if (marketId) {
      trades = await sql<Trade[]>`
        SELECT * FROM trades
        WHERE market_id = ${marketId}
        ORDER BY created_at DESC
        LIMIT ${limit}
      `
    } else {
      trades = await sql<Trade[]>`
        SELECT * FROM trades
        ORDER BY created_at DESC
        LIMIT ${limit}
      `
    }

    return NextResponse.json(trades)
  } catch (error) {
    console.error("Error fetching trades:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
