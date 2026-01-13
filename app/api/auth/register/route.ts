import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { signAuthToken } from "@/lib/auth/token"
import { ethers } from "ethers"
import { z } from "zod"

const registerSchema = z.object({
  wallet_address: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "Dirección de wallet inválida"),
  signature: z.string(),
  nonce: z.string(),
  message: z.string().optional(), // Mensaje opcional para verificación
  full_name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Teléfono inválido").optional(),
  username: z.string().min(3, "Username debe tener al menos 3 caracteres").regex(/^[a-zA-Z0-9_]+$/, "Username solo puede contener letras, números y guiones bajos"),
})

// POST /api/auth/register
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validar datos
    const validation = registerSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { error: "Datos inválidos", details: validation.error.errors },
        { status: 400 }
      )
    }

    const { wallet_address, signature, nonce, message: clientMessage, full_name, email, phone, username } = validation.data

    // Verificar firma - usar el mensaje que el cliente envió o construir uno nuevo
    // Si el cliente envió el mensaje, usarlo; si no, construir uno nuevo
    const message = clientMessage || `HornyBets register nonce: ${nonce}`
    
    let recovered: string
    try {
      recovered = ethers.verifyMessage(message, signature)
    } catch (err) {
      console.error("Error verificando firma:", err)
      return NextResponse.json({ error: "Firma inválida" }, { status: 400 })
    }

    if (recovered.toLowerCase() !== wallet_address.toLowerCase()) {
      console.error("Firma no coincide:", {
        recovered: recovered.toLowerCase(),
        wallet: wallet_address.toLowerCase(),
        message,
        nonce,
      })
      return NextResponse.json({ error: "La firma no coincide con la wallet" }, { status: 400 })
    }

    const normalizedAddress = wallet_address.toLowerCase()

    // Verificar que el email no esté en uso
    const existingEmail = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE email = ${email}
    `
    if (existingEmail.length > 0) {
      return NextResponse.json({ error: "Este email ya está registrado" }, { status: 400 })
    }

    // Verificar que el username no esté en uso
    const existingUsername = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE username = ${username}
    `
    if (existingUsername.length > 0) {
      return NextResponse.json({ error: "Este username ya está en uso" }, { status: 400 })
    }

    // Verificar que la wallet no esté registrada
    const existingWallet = await sql<{ id: string }[]>`
      SELECT id FROM users WHERE wallet_address = ${normalizedAddress}
    `
    if (existingWallet.length > 0) {
      return NextResponse.json({ error: "Esta wallet ya está registrada" }, { status: 400 })
    }

    // Crear usuario
    const users = await sql<{ id: string }[]>`
      INSERT INTO users (wallet_address, full_name, email, phone, username, display_name)
      VALUES (${normalizedAddress}, ${full_name}, ${email}, ${phone || null}, ${username}, ${full_name})
      RETURNING id
    `

    // Firmar token y setear cookie
    const token = signAuthToken({ wallet_address: normalizedAddress })
    const res = NextResponse.json({ 
      success: true, 
      user_id: users[0].id,
      message: "Cuenta creada exitosamente"
    })
    
    // Setear cookie en el response - CONFIGURACIÓN CRÍTICA
    const isProduction = process.env.NODE_ENV === "production"
    res.cookies.set("auth_token", token, {
      httpOnly: true, // No accesible desde JavaScript (seguridad)
      sameSite: "lax", // Protección CSRF
      secure: isProduction, // Solo HTTPS en producción
      maxAge: 60 * 60 * 24 * 7, // 7 días en segundos
      path: "/", // Disponible en todo el sitio
    })
    
    // Log para debug
    console.log("🍪 Cookie configurada en registro:", {
      hasToken: !!token,
      tokenLength: token.length,
      secure: isProduction,
      maxAge: 60 * 60 * 24 * 7,
    })
    
    return res
  } catch (error) {
    console.error("Error en registro:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
