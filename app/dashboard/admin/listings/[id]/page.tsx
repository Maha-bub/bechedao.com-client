import Image from "next/image"
import Link from "next/link"
import { headers } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { MutationButton, ReasonAction } from "@/app/components/dashboard/dashboard-actions"
import { getListing } from "@/lib/api/api"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

export default async function AdminListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  const role = normalizeRole(session.user.role)
  if (role !== "admin") redirect(`/dashboard/${role}`)
  const { id } = await params
  const result = await getListing(id, true)
  if (!result.success || !result.data) notFound()
  const listing = result.data
  return <main className="mx-auto max-w-5xl space-y-6"><Link href="/dashboard/admin/listings" className="text-sm text-muted-foreground">← All listings</Link><header><p className="text-sm text-muted-foreground">Listing {listing._id}</p><h1 className="mt-1 text-3xl font-bold">{listing.title}</h1></header><div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]"><section className="space-y-3">{listing.images?.map((image, index) => <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"><Image src={image} alt={`${listing.title}, photo ${index + 1}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/></div>)}</section><section className="space-y-4 rounded-2xl border bg-card p-5"><div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-muted px-3 py-1 text-sm capitalize">{listing.status}</span><span className="text-2xl font-bold">৳{listing.price.toLocaleString()}</span></div><Detail label="Category" value={listing.category}/><Detail label="Condition" value={listing.condition}/><Detail label="Location" value={listing.location}/><Detail label="Description" value={listing.description}/><Detail label="Seller" value={listing.seller?.businessName || listing.seller?.name || listing.sellerId}/><Detail label="Created" value={listing.createdAt ? new Date(listing.createdAt).toLocaleString() : "—"}/><Detail label="Moderated by" value={listing.moderatedBy}/><Detail label="Last reviewed" value={listing.moderatedAt ? new Date(listing.moderatedAt).toLocaleString() : "Not reviewed"}/><Detail label="Rejection reason" value={listing.rejectionReason}/><div className="flex flex-wrap gap-2">{listing.status === "pending" && <MutationButton mutation="approve-listing" id={listing._id} label="Approve listing"/>}{listing.status === "pending" && <ReasonAction kind="listing" id={listing._id}/>}</div></section></div></main>
}

function Detail({ label, value }: { label: string; value: unknown }) { return <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 whitespace-pre-wrap text-sm">{typeof value === "string" && value ? value : "—"}</p></div> }
