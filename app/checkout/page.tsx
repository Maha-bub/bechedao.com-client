import Link from "next/link"
import { getListing } from "@/lib/api/api"
import { CheckoutForm } from "@/app/checkout/checkout-form"

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ listingId?: string }> }) {
  const { listingId } = await searchParams
  if (!listingId) return <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-16"><h1 className="text-3xl font-bold">Choose an item first</h1><Link className="mt-5 inline-block underline" href="/browse">Browse listings</Link></main>
  const result = await getListing(listingId)
  if (!result.success || !result.data) return <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-16"><h1 className="text-3xl font-bold">This listing is unavailable</h1><Link className="mt-5 inline-block underline" href="/browse">Return to listings</Link></main>
  return <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-12"><p className="text-sm font-semibold text-orange-600">Secure checkout</p><h1 className="mt-2 text-4xl font-bold">Complete your order</h1><div className="mt-7 flex justify-between rounded-xl bg-muted/50 p-4"><span>{result.data.title}</span><strong>৳{result.data.price.toLocaleString()}</strong></div><CheckoutForm listingId={listingId}/></main>
}
