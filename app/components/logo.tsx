import { Sprout } from "lucide-react"
import { cn } from "cn"

/**
 * Brand mark for BecheDao — a marketplace for buying and selling
 * pre-owned and new goods. Green sprout + orange wordmark.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-1.5", className)}>
      <Sprout
        aria-hidden="true"
        className="size-7 shrink-0 text-green-600"
        strokeWidth={2.25}
      />
      <span className="text-2xl leading-none font-extrabold tracking-tight text-orange-500">
        Bechedaw.com
      </span>
    </span>
  )
}
