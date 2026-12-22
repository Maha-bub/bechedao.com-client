import { ChevronsLeft, ChevronsRight, Gift, Lock, Truck, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "cn"

const FEATURES = [
  { icon: Truck, label: "Free shipping" },
  { icon: Gift, label: "Gift voucher" },
  { icon: Wallet, label: "Money back" },
  { icon: Lock, label: "Safe payment" },
] as const

// Orange CTA that overrides the Button default (bg-primary) via cn's merge.
const ctaClass =
  "h-11 rounded-md bg-orange-500 px-7 text-sm font-semibold text-white hover:bg-orange-600"

/** Flat illustration: stacked parcels with a price tag. */
function ParcelArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="24 16 196 160"
      role="img"
      aria-label="Parcels ready to be collected"
      className={cn("h-auto", className)}
      fill="none"
    >
      {/* back parcel */}
      <rect x="30" y="56" width="106" height="98" rx="8" fill="#D8B98D" />
      <rect x="30" y="86" width="106" height="16" fill="#C4A173" />
      <rect x="76" y="56" width="14" height="98" fill="#C4A173" opacity="0.65" />

      {/* front parcel */}
      <rect x="116" y="98" width="96" height="70" rx="8" fill="#EED2AA" />
      <rect x="116" y="120" width="96" height="14" fill="#D8B98D" />
      <rect x="157" y="98" width="14" height="70" fill="#D8B98D" opacity="0.65" />

      {/* price tag */}
      <g transform="rotate(-10 131 46)">
        <rect x="98" y="26" width="66" height="40" rx="9" fill="#F5A623" />
        <circle cx="112" cy="46" r="6" fill="#FFFFFF" />
        <rect x="126" y="38" width="26" height="6" rx="3" fill="#FFFFFF" opacity="0.95" />
        <rect x="126" y="50" width="18" height="6" rx="3" fill="#FFFFFF" opacity="0.75" />
      </g>
    </svg>
  )
}

/** Flat illustration: shopping bag with goods poking out the top. */
function BagArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="40 40 264 252"
      role="img"
      aria-label="Shopping bag filled with goods"
      className={cn("h-auto", className)}
      fill="none"
    >
      {/* goods — drawn first so the bag covers their base */}
      <rect x="120" y="68" width="44" height="104" rx="8" fill="#9CC46B" />
      <rect x="128" y="52" width="28" height="22" rx="6" fill="#7FAE4E" />

      <rect x="170" y="54" width="42" height="118" rx="8" fill="#EFE7D8" />
      <rect x="178" y="70" width="26" height="6" rx="3" fill="#CFC3AC" />
      <rect x="178" y="86" width="17" height="6" rx="3" fill="#CFC3AC" />

      <circle cx="232" cy="124" r="30" fill="#E2574C" />
      <path d="M232 96c1-11 12-17 22-14-2 11-12 17-22 14z" fill="#6FA83F" />

      {/* bag */}
      <path
        d="M64 130h212l-15 128a20 20 0 0 1-20 18H99a20 20 0 0 1-20-18z"
        fill="#F5A623"
      />
      <rect x="66" y="130" width="208" height="16" rx="3" fill="#E0912A" />
      <path
        d="M98 164l5 84"
        stroke="#F7B85A"
        strokeWidth="11"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  )
}

function ArrowButton({
  side,
  label,
}: {
  side: "left" | "right"
  label: string
}) {
  const Icon = side === "left" ? ChevronsLeft : ChevronsRight
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "absolute top-1/2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-md bg-orange-500 text-white outline-none transition-colors hover:bg-orange-600 focus-visible:ring-3 focus-visible:ring-ring/50 lg:flex",
        side === "left" ? "left-4" : "right-4"
      )}
    >
      <Icon className="size-4" strokeWidth={2.5} />
    </button>
  )
}

export function HeroBanner() {
  return (
    <section
      aria-label="Featured"
      className="mx-auto w-full max-w-7xl px-4 sm:px-6"
    >
      {/* reassurance bar */}
      <ul className="grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-4">
        {FEATURES.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center justify-center gap-2 text-center"
          >
            <Icon
              aria-hidden="true"
              className="size-5 shrink-0 text-orange-500"
              strokeWidth={1.75}
            />
            <span className="text-sm font-semibold">{label}</span>
          </li>
        ))}
      </ul>

      {/* hero cards */}
      <div className="grid gap-4 pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        {/* promo card */}
        <aside className="flex flex-col items-center justify-center gap-6 rounded-xl bg-[#E9F0E4] px-6 py-8 text-center">
          <ParcelArt className="w-40 lg:w-44" />
          <div className="flex flex-col items-center gap-4">
            <h2 className="text-2xl leading-tight font-bold lg:text-[28px]">
              Pre-owned
              <br />
              treasures
            </h2>
            <Button type="button" className={ctaClass}>
              Shop now
            </Button>
          </div>
        </aside>

        {/* main banner */}
        <div className="relative overflow-hidden rounded-xl bg-[#F8F1EC]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(120%_100%_at_75%_15%,rgba(255,255,255,0.8),transparent_60%)]"
          />

          <div className="relative grid items-center gap-6 px-6 py-10 sm:grid-cols-2 sm:px-14 lg:py-14">
            <div className="flex flex-col items-center gap-5 text-center sm:items-start sm:text-left">
              <p className="text-sm text-orange-500 lg:text-base">
                Enjoy all the benefits
              </p>
              <h2 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Old &amp;
                <br />
                new finds
              </h2>
              <Button type="button" className={ctaClass}>
                Shop now
              </Button>
            </div>

            <div className="flex justify-center">
              <BagArt className="w-full max-w-[320px]" />
            </div>
          </div>

          <ArrowButton side="left" label="Previous promotion" />
          <ArrowButton side="right" label="Next promotion" />

          <div
            aria-hidden="true"
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2"
          >
            <span className="size-2 rounded-full bg-orange-500/40" />
            <span className="size-2 rounded-full bg-orange-500" />
            <span className="size-2 rounded-full bg-orange-500/40" />
          </div>
        </div>
      </div>
    </section>
  )
}
