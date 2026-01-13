import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { PositionWithMarket } from "@/lib/db/types"

// GET /api/positions?wallet=0x...
export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get("wallet")

  if (!wallet) {
    return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
  }

  try {
    const positions = await sql<PositionWithMarket[]>`
      SELECT 
        p.*,
        m.title as market_title,
        m.status as market_status,
        m.yes_price,
        m.no_price,
        m.outcome as market_outcome
      FROM positions p
      JOIN users u ON p.user_id = u.id
      JOIN markets m ON p.market_id = m.id
      WHERE u.wallet_address = ${wallet.toLowerCase()}
        AND (p.yes_shares > 0 OR p.no_shares > 0)
      ORDER BY p.updated_at DESC
    `

    return NextResponse.json(positions)
  } catch (error) {
    console.error("Error fetching positions:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
