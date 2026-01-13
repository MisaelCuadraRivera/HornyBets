import { cookies } from "next/headers"
import jwt from "jsonwebtoken"

const TOKEN_NAME = "auth_token"
const TOKEN_TTL = 60 * 60 * 24 * 7 // 7 días

interface TokenPayload {
  wallet_address: string
}

function getSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret) {
    throw new Error("AUTH_SECRET no configurado")
  }
  return secret
}

export function signAuthToken(payload: TokenPayload) {
  return jwt.sign(payload, getSecret(), { expiresIn: TOKEN_TTL })
}

export function verifyAuthToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, getSecret()) as TokenPayload
  } catch {
    return null
  }
}

// Nota: setAuthCookie ahora se hace directamente en el response
// Esta función se mantiene por compatibilidad pero no se usa
export function setAuthCookie(token: string) {
  cookies().set(TOKEN_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: TOKEN_TTL,
    path: "/",
  })
}
