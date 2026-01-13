import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

// GET /api/rankings - Get global rankings
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get("type") || "profit" // 'profit', 'win_rate', 'volume', 'reputation'
  const period = searchParams.get("period") || "all_time" // 'daily', 'weekly', 'monthly', 'all_time'
  const limit = Number.parseInt(searchParams.get("limit") || "100")

  try {
    let scoreQuery = ""
    let dateFilter = ""

    switch (type) {
      case "profit":
        scoreQuery = "COALESCE(u.total_profit, 0)"
        break
      case "win_rate":
        scoreQuery = "COALESCE(u.win_rate, 0)"
        break
      case "volume":
        scoreQuery = `
          COALESCE((
            SELECT SUM(total_usdc) 
            FROM trades t 
            JOIN users tu ON t.buyer_id = tu.id OR t.seller_id = tu.id
            WHERE tu.id = u.id
          ), 0)
        `
        break
      case "reputation":
        scoreQuery = "COALESCE(u.reputation_score, 0)"
        break
      default:
        scoreQuery = "COALESCE(u.total_profit, 0)"
    }

    // Apply date filter for period
    if (period === "daily") {
      dateFilter = "AND u.updated_at >= NOW() - INTERVAL '1 day'"
    } else if (period === "weekly") {
      dateFilter = "AND u.updated_at >= NOW() - INTERVAL '7 days'"
    } else if (period === "monthly") {
      dateFilter = "AND u.updated_at >= NOW() - INTERVAL '30 days'"
    }

    const rankings = await sql<Array<{
      rank: number
      user_id: string
      wallet_address: string
      username: string | null
      display_name: string | null
      avatar_url: string | null
      score: number
      total_profit: number
      win_rate: number
      total_trades: number
      reputation_score: number
    }>>`
      SELECT 
        ROW_NUMBER() OVER (ORDER BY ${sql.unsafe(scoreQuery)} DESC) as rank,
        u.id as user_id,
        u.wallet_address,
        u.username,
        u.display_name,
        u.avatar_url,
        ${sql.unsafe(scoreQuery)} as score,
        COALESCE(u.total_profit, 0) as total_profit,
        COALESCE(u.win_rate, 0) as win_rate,
        COALESCE(u.total_trades, 0) as total_trades,
        COALESCE(u.reputation_score, 0) as reputation_score
      FROM users u
      WHERE ${sql.unsafe(scoreQuery)} > 0 ${sql.unsafe(dateFilter)}
      ORDER BY ${sql.unsafe(scoreQuery)} DESC
      LIMIT ${limit}
    `

    return NextResponse.json({ rankings, type, period })
  } catch (error) {
    console.error("Error fetching rankings:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
