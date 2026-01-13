import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { signAuthToken } from "@/lib/auth/token"
import { ethers } from "ethers"

// POST /api/auth/login
// Body: { wallet_address, signature, nonce }
export async function POST(request: NextRequest) {
  try {
    const { wallet_address, signature, nonce } = (await request.json()) as {
      wallet_address?: string
      signature?: string
      nonce?: string
    }

    if (!wallet_address || !signature || !nonce) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    const message = `HornyBets login nonce: ${nonce}`
    let recovered: string
    try {
      recovered = ethers.verifyMessage(message, signature)
    } catch (err) {
      return NextResponse.json({ error: "Firma inválida" }, { status: 400 })
    }

    if (recovered.toLowerCase() !== wallet_address.toLowerCase()) {
      return NextResponse.json({ error: "La firma no coincide con la wallet" }, { status: 400 })
    }

    const normalizedAddress = wallet_address.toLowerCase()

    // Verificar que el usuario existe (debe estar registrado)
    const users = await sql<{ id: string; email: string | null }[]>`
      SELECT id, email FROM users WHERE wallet_address = ${normalizedAddress}
    `

    if (users.length === 0) {
      return NextResponse.json({ 
        error: "Usuario no encontrado. Por favor regístrate primero." 
      }, { status: 404 })
    }

    // Verificar que el usuario tiene email (está completamente registrado)
    if (!users[0].email) {
      return NextResponse.json({ 
        error: "Cuenta incompleta. Por favor completa tu registro." 
      }, { status: 400 })
    }

    // Firmar token y setear cookie
    const token = signAuthToken({ wallet_address: normalizedAddress })
    const res = NextResponse.json({ success: true, user_id: users[0].id })
    
    // Setear cookie en el response - CONFIGURACIÓN CRÍTICA
    const isProduction = process.env.NODE_ENV === "production"
    res.cookies.set("auth_token", token, {
      httpOnly: true, // No accesible desde JavaScript (seguridad)
      sameSite: "lax", // Protección CSRF
      secure: isProduction, // Solo HTTPS en producción
      maxAge: 60 * 60 * 24 * 7, // 7 días en segundos
      path: "/", // Disponible en todo el sitio
      // NO establecer 'domain' - dejar que use el dominio actual
    })
    
    // Log para debug
    console.log("🍪 Cookie configurada en login:", {
      hasToken: !!token,
      tokenLength: token.length,
      secure: isProduction,
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    })
    
    return res
  } catch (error) {
    console.error("Error en login:", error)
    return NextResponse.json({ error: "Error interno" }, { status: 500 })
  }
}
