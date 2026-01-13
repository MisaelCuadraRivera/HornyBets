import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { Notification } from "@/lib/db/types"

// GET /api/notifications - Get user notifications
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const wallet = searchParams.get("wallet")
  const unread_only = searchParams.get("unread_only") === "true"

  if (!wallet) {
    return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
  }

  try {
    // Get user
    const users = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE wallet_address = ${wallet.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ notifications: [] })
    }

    const userId = users[0].id

    let query = sql<Notification[]>`
      SELECT n.*, 
        u.wallet_address as actor_address,
        u.username as actor_username,
        u.display_name as actor_display_name,
        u.avatar_url as actor_avatar_url
      FROM notifications n
      LEFT JOIN users u ON n.actor_id = u.id
      WHERE n.user_id = ${userId}
    `

    if (unread_only) {
      query = sql<Notification[]>`
        ${query} AND n.is_read = FALSE
      `
    }

    query = sql<Notification[]>`
      ${query}
      ORDER BY n.created_at DESC
      LIMIT 50
    `

    const notifications = await query

    return NextResponse.json({ notifications })
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/notifications/[id]/read - Mark notification as read
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { notification_id, wallet_address } = body as {
      notification_id: string
      wallet_address: string
    }

    // Get user
    const users = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE wallet_address = ${wallet_address.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    await sql`
      UPDATE notifications 
      SET is_read = TRUE 
      WHERE id = ${notification_id}::uuid AND user_id = ${users[0].id}
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error marking notification as read:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
