import Link from "next/link"
import { notFound } from "next/navigation"
import { getAdminUser } from "@/lib/api/api"
import { requireRole } from "@/lib/require-role"

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("admin")
  const { id } = await params
  const result = await getAdminUser(id)
  if (!result.success || !result.data) notFound()
  const user = result.data
  const orders = Array.isArray(user.orders) ? user.orders as Record<string, unknown>[] : []
  const application = user.sellerApplication && typeof user.sellerApplication === "object" ? user.sellerApplication as Record<string, unknown> : null
  const documentUrls = Array.isArray(application?.documentUrls) ? application.documentUrls.filter((url): url is string => typeof url === "string" && /^https?:\/\//i.test(url)) : []
  return <main className="mx-auto max-w-4xl space-y-6"><Link href="/dashboard/admin/users" className="text-sm text-muted-foreground">← All users</Link><header><p className="text-sm text-muted-foreground">Account details</p><h1 className="text-2xl font-bold">{user.name || "User"}</h1></header><section className="grid gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-2"><Detail label="Email" value={user.email}/><Detail label="Role" value={user.role}/><Detail label="Seller status" value={user.sellerStatus}/><Detail label="Premium status" value={user.premiumStatus}/><Detail label="Account" value={user.isBanned ? "Banned" : "Active"}/><Detail label="Phone" value={user.phone}/><Detail label="Address" value={user.address}/></section>{application && <section className="space-y-3 rounded-2xl border bg-card p-5"><h2 className="font-semibold">Seller application</h2><Detail label="Business" value={application.businessName}/><Detail label="Status" value={application.status}/><Detail label="Description" value={application.businessDescription}/><Detail label="Rejection reason" value={application.rejectionReason}/><div><p className="text-xs text-muted-foreground">Submitted documents</p>{documentUrls.length ? <ul className="mt-2 list-inside list-disc space-y-1 text-sm">{documentUrls.map((url, index) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="text-primary underline">Document {index + 1}</a></li>)}</ul> : <p className="mt-1 text-sm text-muted-foreground">No documents submitted</p>}</div></section>}<section className="space-y-3"><h2 className="font-semibold">Recent orders</h2>{orders.length ? orders.map((order) => <article key={String(order._id)} className="flex flex-wrap justify-between gap-2 rounded-xl border p-4"><span>{String(order.title ?? "Order")}</span><span className="text-sm capitalize text-muted-foreground">{String(order.status)} · ৳{Number(order.price ?? 0).toLocaleString()}</span></article>) : <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">No orders found.</p>}</section></main>
}

function Detail({ label, value }: { label: string; value: unknown }) { return <div><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 break-words text-sm">{typeof value === "string" && value ? value : "—"}</p></div> }
