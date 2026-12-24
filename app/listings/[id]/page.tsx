import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getListing } from "@/lib/api/api"

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const result = await getListing(id)
  if (!result.success || !result.data) notFound()
  const listing = result.data
  return <main className="mx-auto grid min-h-[60vh] max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
    <div className="space-y-3">{listing.images?.length ? <><div className="relative aspect-square overflow-hidden rounded-3xl bg-muted"><Image src={listing.images[0]} alt={listing.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></div>{listing.images.length > 1 && <div className="grid grid-cols-4 gap-3">{listing.images.slice(1).map((image, index) => <div key={`${image}-${index}`} className="relative aspect-square overflow-hidden rounded-xl bg-muted"><Image src={image} alt={`${listing.title}, photo ${index + 2}`} fill sizes="20vw" className="object-cover"/></div>)}</div>}</> : <div className="grid aspect-square place-items-center rounded-3xl bg-muted text-muted-foreground">No product photos</div>}</div>
    <div className="flex flex-col items-start"><Link href="/browse" className="text-sm text-muted-foreground">← Back to listings</Link><p className="mt-8 text-sm font-semibold text-orange-600">{listing.category}</p><h1 className="mt-2 text-4xl font-bold">{listing.title}</h1><p className="mt-4 text-3xl font-bold">৳{listing.price.toLocaleString()}</p><p className="mt-6 leading-7 text-muted-foreground">{listing.description}</p><div className="mt-6 flex flex-wrap gap-2 text-sm"><span className="rounded-full bg-muted px-3 py-1">{listing.condition}</span><span className="rounded-full bg-muted px-3 py-1">{listing.location}</span></div>{listing.seller && <section className="mt-6 w-full rounded-xl border p-4"><p className="text-xs font-medium text-muted-foreground">Seller</p><p className="mt-1 font-semibold">{listing.seller.businessName || listing.seller.name || "Approved seller"}</p>{listing.seller.name && listing.seller.businessName && <p className="mt-1 text-sm text-muted-foreground">{listing.seller.name}</p>}</section>}<Link href={`/checkout?listingId=${encodeURIComponent(listing._id)}`} className="mt-8 rounded-xl bg-primary px-7 py-3 font-semibold text-primary-foreground">Buy now</Link><p className="mt-4 text-sm text-muted-foreground">Checkout is processed securely in Bangladeshi Taka.</p></div>
  </main>
}
