"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface PriceChartProps {
  marketId: string
  yesPrice: number
}

const TIMEFRAMES = ["1H", "1D", "1W", "1M", "All"]

export function PriceChart({ marketId, yesPrice }: PriceChartProps) {
  const [timeframe, setTimeframe] = useState("1W")

  // Generate mock chart data for visualization
  const generateMockData = () => {
    const points = 50
    const data = []
    let price = 0.45

    for (let i = 0; i < points; i++) {
      price += (Math.random() - 0.48) * 0.03
      price = Math.max(0.1, Math.min(0.9, price))
      data.push(price)
    }

    // Make last point match current price
    data[data.length - 1] = yesPrice
    return data
  }

  const data = generateMockData()
  const minPrice = Math.min(...data)
  const maxPrice = Math.max(...data)
  const range = maxPrice - minPrice || 0.1

  const pathData = data
    .map((price, i) => {
      const x = (i / (data.length - 1)) * 100
      const y = 100 - ((price - minPrice) / range) * 100
      return `${i === 0 ? "M" : "L"} ${x} ${y}`
    })
    .join(" ")

  const areaPath = pathData + ` L 100 100 L 0 100 Z`

  const isUp = data[data.length - 1] > data[0]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base">Price History</CardTitle>
        <div className="flex gap-1">
          {TIMEFRAMES.map((tf) => (
            <Button
              key={tf}
              variant={timeframe === tf ? "default" : "ghost"}
              size="sm"
              className="h-7 px-2 text-xs"
              onClick={() => setTimeframe(tf)}
            >
              {tf}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative h-48">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
            <defs>
              <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={isUp ? "rgb(74, 222, 128)" : "rgb(248, 113, 113)"} stopOpacity="0.3" />
                <stop offset="100%" stopColor={isUp ? "rgb(74, 222, 128)" : "rgb(248, 113, 113)"} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#areaGradient)" />
            <path
              d={pathData}
              fill="none"
              stroke={isUp ? "rgb(74, 222, 128)" : "rgb(248, 113, 113)"}
              strokeWidth="0.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="absolute right-0 top-0 flex flex-col items-end text-xs text-muted-foreground">
            <span>{(maxPrice * 100).toFixed(0)}¢</span>
          </div>
          <div className="absolute bottom-0 right-0 flex flex-col items-end text-xs text-muted-foreground">
            <span>{(minPrice * 100).toFixed(0)}¢</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div>
            <span className="text-muted-foreground">Current: </span>
            <span className="font-mono font-semibold">{(yesPrice * 100).toFixed(1)}¢</span>
          </div>
          <div className={isUp ? "text-chart-1" : "text-chart-2"}>
            {isUp ? "+" : ""}
            {((data[data.length - 1] - data[0]) * 100).toFixed(1)}¢
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
