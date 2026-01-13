import { Suspense } from "react"
import { MarketsPageContent } from "@/components/markets/markets-page-content"

export default function MarketsPage() {
  return (
    <Suspense fallback={null}>
      <MarketsPageContent />
    </Suspense>
  )
}
