import { type NextRequest, NextResponse } from "next/server"
import { processOrder } from "@/lib/trading/matching-engine"

// POST /api/orders/match - Trigger order matching
export async function POST(request: NextRequest) {
  try {
    const { order_id } = await request.json()

    if (!order_id) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 })
    }

    const result = await processOrder(order_id)

    return NextResponse.json({
      success: true,
      trades: result.trades,
      filled: result.totalFilled,
      remaining: result.remainingQuantity,
      average_price: result.averagePrice,
    })
  } catch (error) {
    console.error("Error matching order:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 },
    )
  }
}
