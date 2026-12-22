import { cn } from "cn"

/**
 * Brand mark for BecheDao — a marketplace for buying and selling
 * pre-owned and new goods. Two arrows in a loop: things change hands.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-6 shrink-0 text-primary"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8a9 9 0 0 1 15.5-4.5L21 6" />
        <path d="M21 3v3h-3" />
        <path d="M21 16a9 9 0 0 1-15.5 4.5L3 18" />
        <path d="M3 21v-3h3" />
      </svg>
      <span className="text-base leading-none font-semibold tracking-tight">
        BecheDao
      </span>
    </span>
  )
}
