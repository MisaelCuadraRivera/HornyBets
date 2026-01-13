import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verifyAuthToken } from "@/lib/auth/token"
import { sql } from "@/lib/db"
import type { UserProfile } from "@/lib/db/types"

// GET /api/auth/me
export async function GET() {
  try {
    const cookieStore = await cookies()
    const allCookies = cookieStore.getAll()
    const authCookie = cookieStore.get("auth_token")
    const token = authCookie?.value
    
    console.log("🔍 Verificando sesión:", {
      totalCookies: allCookies.length,
      hasAuthCookie: !!authCookie,
      hasToken: !!token,
      tokenLength: token?.length || 0,
    })
    
    if (!token) {
      console.log("❌ No hay token en cookies")
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    const payload = verifyAuthToken(token)
    if (!payload) {
      console.log("❌ Token inválido o expirado")
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }
    
    console.log("✅ Token válido para:", payload.wallet_address)

    const users = await sql<UserProfile[]>`
      SELECT 
        u.*,
        (SELECT COUNT(*) FROM followers WHERE following_id = u.id) as followers_count,
        (SELECT COUNT(*) FROM followers WHERE follower_id = u.id) as following_count
      FROM users u
      WHERE wallet_address = ${payload.wallet_address}
    `

    if (users.length === 0) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    return NextResponse.json({ authenticated: true, user: users[0] })
  } catch (error) {
    console.error("Error en auth/me:", error)
    return NextResponse.json({ error: "Error interno" }, { status: 500 })
  }
}
