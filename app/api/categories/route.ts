import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import type { Category } from "@/lib/db/types"

// GET /api/categories
export async function GET() {
  try {
    const categories = await sql<Category[]>`
      SELECT * FROM categories ORDER BY name
    `

    return NextResponse.json(categories)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
