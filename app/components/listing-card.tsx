import Image from "next/image"
import Link from "next/link"
import type { Listing } from "@/lib/types"

export function ListingCard({ listing }: { listing: Listing }) {
  return <Link href={`/listings/${listing._id}`} className="group overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
    <div className="relative aspect-[4/3] bg-muted">{listing.images?.[0] ? <Image src={listing.images[0]} alt={listing.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform group-hover:scale-[1.03]"/> : <div className="grid h-full place-items-center text-sm text-muted-foreground">Photo coming soon</div>}</div>
    <div className="space-y-2 p-4"><div className="flex items-start justify-between gap-3"><h3 className="line-clamp-1 font-semibold">{listing.title}</h3><span className="shrink-0 font-bold text-orange-600">৳{listing.price.toLocaleString()}</span></div><p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">{listing.description}</p><div className="flex justify-between gap-2 text-xs text-muted-foreground"><span className="capitalize">{listing.condition}</span><span className="truncate">{listing.location}</span></div>{listing.seller && <p className="truncate text-xs text-muted-foreground">Sold by {listing.seller.businessName || listing.seller.name || "Approved seller"}</p>}</div>
  </Link>
}
