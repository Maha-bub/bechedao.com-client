import Link from "next/link"
import { MutationButton, CategoryEditForm, CategoryForm } from "@/app/components/dashboard/dashboard-actions"
import { ListingCard } from "@/app/components/listing-card"
import type { Category, Listing, Order, Review, SellerApplication, UserRecord } from "@/lib/types"

type RecordRow = Listing | Order | Review | SellerApplication | UserRecord | Category | Record<string, unknown>

const text = (value: unknown) => typeof value === "string" || typeof value === "number" ? String(value) : ""
const id = (row: RecordRow) => text(row._id)

export function RecordsPanel({ title, rows, kind, emptyText }: { title: string; rows: RecordRow[]; kind: string; emptyText?: string }) {
  return <section className="space-y-4"><div><h2 className="text-lg font-semibold">{title}</h2><p className="text-sm text-muted-foreground">{rows.length} item{rows.length === 1 ? "" : "s"}</p></div>{kind === "categories" && <CategoryForm />}{rows.length === 0 ? <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">{emptyText ?? "Nothing here yet."}</div> : <div className="space-y-3">{rows.map((raw) => {
    const row = raw as Record<string, unknown>
    const rowId = id(raw)
    const name = text(row.title || row.name || row.businessName || row.category || row.email || row.transactionId) || "Marketplace record"
    const status = text(row.status || row.paymentStatus || row.sellerStatus || row.role)
    const description = text(row.description || row.businessDescription || row.comment || row.location)
    const price = typeof row.price === "number" ? `৳${row.price.toLocaleString()}` : typeof row.amount === "number" ? `৳${row.amount.toLocaleString()}` : ""
    if (kind === "wishlist") return <div key={rowId} className="relative"><ListingCard listing={raw as Listing}/><div className="absolute top-3 right-3"><MutationButton mutation="remove-wishlist" id={rowId} label="Remove"/></div></div>
    return <article key={rowId} className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{name}</h3>{status && <span className="rounded-full bg-muted px-2 py-0.5 text-xs capitalize">{status}</span>}{typeof row.rating === "number" && <span className="text-sm">★ {row.rating}/5</span>}</div><p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{description || text(row.email) || `ID ${rowId}`}</p><p className="mt-2 text-xs text-muted-foreground">{price}{price && row.createdAt ? " · " : ""}{text(row.createdAt) ? new Date(text(row.createdAt)).toLocaleDateString() : ""}</p></div><div className="flex flex-wrap gap-2">
      {kind === "my-orders" && <Link href={`/dashboard/user/orders/${rowId}`} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">View order</Link>}
      {kind === "purchases" && <Link href={`/dashboard/seller/purchases/${rowId}`} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">View order</Link>}
      {kind === "my-orders" && ["pending", "confirmed"].includes(status) && <MutationButton mutation="cancel-order" id={rowId} label="Cancel"/>}
      {kind === "my-orders" && status === "shipped" && <MutationButton mutation="deliver-order" id={rowId} label="Mark delivered"/>}
      {kind === "orders" && text(row.paymentStatus) === "paid" && !["refunded", "cancelled"].includes(status) && <MutationButton mutation="refund-order" id={rowId} label="Refund"/>}
      {kind === "sales" && status === "confirmed" && <MutationButton mutation="ship-order" id={rowId} label="Mark shipped"/>}
      {kind === "sales" && status === "shipped" && <MutationButton mutation="deliver-order" id={rowId} label="Mark delivered"/>}
      {kind === "listings" && text(row.status) === "pending" && <MutationButton mutation="approve-listing" id={rowId} label="Approve"/>}
      {kind === "listings" && text(row.status) === "pending" && <MutationButton mutation="reject-listing" id={rowId} label="Reject"/>}
      {kind === "listings" && <MutationButton mutation="feature-listing" id={rowId} label="Feature"/>}
      {kind === "listings" && <Link href={`/dashboard/seller/listings/${rowId}/edit`} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">Edit</Link>}
      {kind === "listings" && <MutationButton mutation="delete-listing" id={rowId} label="Delete"/>}
      {kind === "admin-listings" && text(row.status) === "pending" && <MutationButton mutation="approve-listing" id={rowId} label="Approve"/>}
      {kind === "admin-listings" && text(row.status) === "pending" && <MutationButton mutation="reject-listing" id={rowId} label="Reject"/>}
      {kind === "admin-listings" && text(row.status) === "approved" && <MutationButton mutation="mark-sold" id={rowId} label="Mark sold"/>}
      {kind === "admin-listings" && <MutationButton mutation={row.featured ? "unfeature-listing" : "feature-listing"} id={rowId} label={row.featured ? "Unfeature" : "Feature"}/>}
      {kind === "admin-listings" && <MutationButton mutation="delete-listing" id={rowId} label="Delete"/>}
      {kind === "sellers" && status === "pending" && <MutationButton mutation="approve-application" id={rowId} label="Approve"/>}
      {kind === "sellers" && status === "pending" && <MutationButton mutation="reject-application" id={rowId} label="Reject"/>}
      {kind === "users" && <MutationButton mutation={row.isBanned ? "unban-user" : "ban-user"} id={rowId} label={row.isBanned ? "Unban" : "Ban"}/>}
      {kind === "users" && row.role === "user" && <MutationButton mutation="promote-seller" id={rowId} label="Promote to seller"/>}
      {kind === "reviews" && <MutationButton mutation="delete-review" id={rowId} label="Remove"/>}
      {kind === "categories" && <MutationButton mutation="delete-category" id={rowId} label="Delete"/>}
      {kind === "categories" && <CategoryEditForm category={raw as Category}/>}
    </div></article>
  })}</div>}</section>
}
