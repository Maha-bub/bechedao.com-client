"use client"

import { useState } from "react"
import { startSellerPremiumCheckout } from "@/lib/api/api"
import { toast } from "@/components/ui/toast"

export function PremiumPanel({ active, success = false, available = true, priceBdt }: { active: boolean; success?: boolean; available?: boolean; priceBdt?: number }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const priceLabel =
    priceBdt && priceBdt > 0 ? `৳${priceBdt.toLocaleString()} one-time` : null
  async function checkout() {
    setBusy(true)
    setError("")
    const result = await startSellerPremiumCheckout()
    if (!result.success || !result.data?.url) {
      const message = result.message || "Could not start premium checkout."
      setError(message)
      toast.add({ type: "error", title: "Premium checkout failed", description: message })
      setBusy(false)
      return
    }
    window.location.assign(result.data.url)
  }
  return <section className="rounded-2xl border bg-card p-5"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold text-orange-700 dark:text-orange-400">Seller premium</p><h2 className="mt-1 text-lg font-semibold">{active ? "Premium is active" : "Activate premium to list products"}</h2><p className="mt-1 max-w-2xl text-sm text-muted-foreground">{active ? "Your approved seller account can create and edit listings." : priceLabel ? `${priceLabel} through Stripe Checkout. Your status changes only after the backend verifies payment.` : "Complete the one-time payment through Stripe Checkout. Your status changes only after the backend verifies payment."}</p>{success && active && <p role="status" className="mt-2 text-sm font-medium text-green-700">Payment verified. Premium is active.</p>}{!available && <p role="alert" className="mt-2 text-sm text-destructive">Could not load your seller status. Refresh the page to try again.</p>}{error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}</div>{!active && available && <button type="button" onClick={() => void checkout()} disabled={busy} className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50">{busy ? "Opening checkout…" : "Purchase premium"}</button>}</div></section>
}
