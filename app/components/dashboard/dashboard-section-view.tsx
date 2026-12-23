import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { DASHBOARD_SECTIONS, normalizeRole, type Role } from "@/lib/dashboard"
import { getAdminListings, getAdminOrders, getAdminPayments, getAdminReviews, getAdminUsers, getCategories, getMySellerApplication, getMyListings, getMyOrders, getMyReviews, getMyWishlist, getSellerApplications, getSellerSales } from "@/lib/api/api"
import { SellerApplicationForm } from "@/app/components/dashboard/dashboard-actions"
import { RecordsPanel } from "@/app/components/dashboard/records-panel"
import type { Category, Listing, Order, Review, SellerApplication, UserRecord } from "@/lib/types"

export async function DashboardSectionView({ slug, expectedRole }: { slug: string; expectedRole?: Role }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  const role = normalizeRole(session.user.role)
  if (expectedRole && role !== expectedRole) redirect(`/dashboard/${role}`)
  const section = DASHBOARD_SECTIONS[role].find((item) => item.slug === slug)
  if (!section) redirect(`/dashboard/${role}`)
  if (role === "seller" && session.user.sellerStatus !== "approved") redirect("/dashboard/seller")

  const Icon = section.icon
  let rows: (Listing | Order | Review | SellerApplication | UserRecord | Category | Record<string, unknown>)[] = []
  let kind = slug
  let emptyText: string | undefined
  let showApplicationForm = false
  let applicationMessage = ""

  if (role === "user" && slug === "orders") {
    const result = await getMyOrders(); rows = result.data ?? []; kind = "my-orders"
  } else if (role === "user" && slug === "wishlist") {
    const result = await getMyWishlist(); rows = result.data ?? []; kind = "wishlist"
  } else if (role === "user" && slug === "reviews") {
    const result = await getMyReviews(); rows = result.data ?? []; kind = "reviews-mine"
  } else if (role === "user" && slug === "become-seller") {
    const result = await getMySellerApplication()
    const application = result.data as SellerApplication | null
    if (application?.status === "pending") applicationMessage = "Your application is pending review. We’ll notify you when there is an update."
    else if (application?.status === "approved") applicationMessage = "Your seller application is approved. Open the seller dashboard to get started."
    else showApplicationForm = true
  } else if (role === "seller" && slug === "listings") {
    const result = await getMyListings(); rows = result.data ?? []; kind = "listings"; emptyText = "You have not created a listing yet."
  } else if (role === "seller" && slug === "sales") {
    const result = await getSellerSales(); rows = result.data ?? []; kind = "sales"
  } else if (role === "seller" && slug === "purchases") {
    const result = await getMyOrders(); rows = result.data ?? []; kind = "purchases"
  } else if (role === "admin" && slug === "users") {
    const result = await getAdminUsers(); rows = result.data ?? []; kind = "users"
  } else if (role === "admin" && slug === "sellers") {
    const result = await getSellerApplications(); rows = result.data ?? []; kind = "sellers"
  } else if (role === "admin" && slug === "listings") {
    const result = await getAdminListings(); rows = result.data ?? []; kind = "admin-listings"
  } else if (role === "admin" && slug === "categories") {
    const result = await getCategories(); rows = result.data ?? []; kind = "categories"
  } else if (role === "admin" && slug === "orders") {
    const result = await getAdminOrders(); rows = result.data ?? []; kind = "orders"
  } else if (role === "admin" && slug === "transactions") {
    const result = await getAdminPayments(); rows = result.data ?? []; kind = "transactions"
  } else if (role === "admin" && slug === "reviews") {
    const result = await getAdminReviews(); rows = result.data ?? []; kind = "reviews"
  }

  return <div className="flex flex-col gap-6"><header className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-orange-500/10 text-orange-600"><Icon className="size-5" aria-hidden="true"/></span><div><h1 className="text-2xl font-bold">{section.label}</h1><p className="text-sm text-muted-foreground">{section.description}</p></div>{role === "seller" && slug === "listings" && <Link href="/dashboard/seller/listings/create" className="ml-auto rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Create listing</Link>}</header>
    {slug === "become-seller" && role === "user" ? <div className="space-y-4">{applicationMessage && <p className="rounded-xl border bg-card p-4 text-sm">{applicationMessage}</p>}{showApplicationForm && <SellerApplicationForm/>}</div> : <RecordsPanel title={section.label} rows={rows} kind={kind} emptyText={emptyText}/>}</div>
}
