"use client"

import { useState } from "react"
import { startCheckout } from "@/lib/api/api"
import { toast } from "@/components/ui/toast"

export function CheckoutForm({ listingId }: { listingId: string }) {
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  async function submit(formData: FormData) {
    setBusy(true)
    setMessage("")
    const result = await startCheckout({ listingId, shippingAddress: String(formData.get("address") ?? "") })
    if (result.success && result.data?.url) window.location.assign(result.data.url)
    else {
      const message = result.message || "Could not start checkout."
      setMessage(message)
      toast.add({ type: "error", title: "Checkout failed", description: message })
      setBusy(false)
    }
  }
  return <form action={submit} className="mt-6 max-w-xl space-y-4 rounded-2xl border bg-card p-6"><label className="block text-sm font-medium">Delivery address<textarea required name="address" rows={4} className="mt-2 w-full rounded-lg border bg-background px-3 py-2" placeholder="Street, area, city"/></label>{message && <p role="alert" className="text-sm text-red-600">{message}</p>}<button disabled={busy} className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">{busy ? "Opening secure checkout…" : "Continue to secure payment"}</button></form>
}
