import { type NextRequest, NextResponse } from "next/server"
import { randomUUID } from "crypto"

// GET /api/auth/nonce?type=login|register -> genera nonce para firmar
export async function GET(request: NextRequest) {
  const nonce = randomUUID()
  const type = request.nextUrl.searchParams.get("type") || "login"
  const message = `HornyBets ${type} nonce: ${nonce}`
  return NextResponse.json({ nonce, message })
}
