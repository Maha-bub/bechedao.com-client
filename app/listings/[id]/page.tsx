import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getListing } from "@/lib/api/api"

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const result = await getListing(id)
  if (!result.success || !result.data) notFound()
  const listing = result.data
  return <main className="mx-auto grid min-h-[60vh] max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2"><div className="relative aspect-square overflow-hidden rounded-3xl bg-muted">{listing.images?.[0] ? <Image src={listing.images[0]} alt={listing.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/> : <div className="grid h-full place-items-center text-muted-foreground">Photo coming soon</div>}</div><div className="flex flex-col items-start"><Link href="/browse" className="text-sm text-muted-foreground">← Back to listings</Link><p className="mt-8 text-sm font-semibold text-orange-600">{listing.category}</p><h1 className="mt-2 text-4xl font-bold">{listing.title}</h1><p className="mt-4 text-3xl font-bold">৳{listing.price.toLocaleString()}</p><p className="mt-6 leading-7 text-muted-foreground">{listing.description}</p><div className="mt-6 flex gap-2 text-sm"><span className="rounded-full bg-muted px-3 py-1">{listing.condition}</span><span className="rounded-full bg-muted px-3 py-1">{listing.location}</span></div><Link href={`/checkout?listingId=${encodeURIComponent(listing._id)}`} className="mt-8 rounded-xl bg-primary px-7 py-3 font-semibold text-primary-foreground">Buy now</Link><p className="mt-4 text-sm text-muted-foreground">Checkout is processed securely in Bangladeshi Taka.</p></div></main>
}
