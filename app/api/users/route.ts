import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { User } from "@/lib/db/types"

// GET /api/users?wallet=0x...
export async function GET(request: NextRequest) {
  const wallet = request.nextUrl.searchParams.get("wallet")

  if (!wallet) {
    return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
  }

  try {
    const users = await sql<User[]>`
      SELECT * FROM users WHERE wallet_address = ${wallet.toLowerCase()}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(users[0])
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// POST /api/users - Create or get user by wallet (legacy, usar /api/auth/register para registro completo)
export async function POST(request: NextRequest) {
  try {
    const { wallet_address, username } = await request.json()

    if (!wallet_address) {
      return NextResponse.json({ error: "Wallet address required" }, { status: 400 })
    }

    const normalizedAddress = wallet_address.toLowerCase()

    // Verificar si el usuario ya existe
    const existing = await sql<User[]>`
      SELECT * FROM users WHERE wallet_address = ${normalizedAddress}
    `

    if (existing.length > 0) {
      return NextResponse.json(existing[0])
    }

    // Solo crear usuario básico si no existe (para compatibilidad)
    // Para registro completo, usar /api/auth/register
    const users = await sql<User[]>`
      INSERT INTO users (wallet_address, username)
      VALUES (${normalizedAddress}, ${username || null})
      RETURNING *
    `

    return NextResponse.json(users[0])
  } catch (error) {
    console.error("Error creating user:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
