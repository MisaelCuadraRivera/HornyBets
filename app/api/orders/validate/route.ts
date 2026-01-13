import { type NextRequest, NextResponse } from "next/server"
import { validateOrder, validateSellOrder } from "@/lib/trading/validation"

// POST /api/orders/validate - Validate order before submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { market_id, wallet_address, side, direction, price, quantity } = body

    // Basic validation
    const validation = await validateOrder({
      marketId: market_id,
      walletAddress: wallet_address,
      side,
      direction,
      price,
      quantity,
    })

    // Additional sell validation
    if (direction === "sell" && validation.isValid) {
      const sellValidation = await validateSellOrder(wallet_address, market_id, side, quantity)

      if (!sellValidation.isValid) {
        validation.isValid = false
        validation.errors.push(...sellValidation.errors)
      }
    }

    return NextResponse.json(validation)
  } catch (error) {
    console.error("Error validating order:", error)
    return NextResponse.json({ isValid: false, errors: ["Validation failed"] }, { status: 500 })
  }
}
