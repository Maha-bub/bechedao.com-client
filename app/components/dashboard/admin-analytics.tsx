import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { AdminDashboardStats, RevenuePoint, TrendPoint } from "@/lib/types"

function OrderChart({ data, kind }: { data: TrendPoint[] | RevenuePoint[]; kind: "orders" | "revenue" }) {
  if (!data.length) return <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No monthly activity to chart yet.</p>
  const values = data.map((item) => kind === "orders" ? (item as TrendPoint).count : (item as RevenuePoint).revenue)
  const max = Math.max(...values, 1)
  return <div className="grid h-48 grid-cols-6 items-end gap-2" role="img" aria-label={kind === "orders" ? "Monthly orders" : "Monthly paid revenue in Bangladeshi Taka"}>{data.map((item, index) => {
    const amount = values[index] ?? 0
    const height = Math.max(amount === 0 ? 3 : 8, (amount / max) * 100)
    return <div key={item.month} className="flex h-full min-w-0 flex-col items-center justify-end gap-2"><span className="max-w-full truncate text-[10px] text-muted-foreground">{kind === "orders" ? amount : `৳${amount.toLocaleString()}`}</span><div className="w-full max-w-10 rounded-t-md bg-green-700/80" style={{ height: `${height}%` }}/><span className="text-[10px] text-muted-foreground">{item.month.slice(5)}</span></div>
  })}</div>
}

function Status({ value }: { value: string }) {
  const tone = value === "approved" || value === "paid" || value === "delivered" ? "bg-green-600/10 text-green-700 dark:text-green-400" : value === "pending" || value === "unpaid" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" : value === "rejected" || value === "refunded" || value === "cancelled" ? "bg-red-500/10 text-red-700 dark:text-red-400" : "bg-muted text-muted-foreground"
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tone}`}>{value}</span>
}

/**
 * Admin-only analytics blocks for the shared dashboard home. Same card
 * language as every other overview section; data comes from /stats/admin.
 */
export function AdminAnalytics({ stats }: { stats: AdminDashboardStats }) {
  const currency = (amount: number) => `৳${amount.toLocaleString()}`
  return <>
    <section className="grid gap-5 xl:grid-cols-2" aria-label="Marketplace analytics">
      <Card><CardHeader><CardTitle>Order trend</CardTitle><CardDescription>Orders created in the most recent six active months.</CardDescription></CardHeader><CardContent><OrderChart data={stats.monthlyOrders} kind="orders"/></CardContent></Card>
      <Card><CardHeader><CardTitle>Paid revenue</CardTitle><CardDescription>Revenue from payments confirmed as paid, grouped by month.</CardDescription></CardHeader><CardContent><OrderChart data={stats.monthlyRevenue} kind="revenue"/></CardContent></Card>
      <Card><CardHeader><CardTitle>Listings and seller approvals</CardTitle><CardDescription>Monthly submissions and approved seller applications.</CardDescription></CardHeader><CardContent><div className="grid gap-6 sm:grid-cols-2"><div><p className="mb-3 text-sm font-medium">Listings submitted</p><OrderChart data={stats.monthlyListings} kind="orders"/></div><div><p className="mb-3 text-sm font-medium">Seller approvals</p><OrderChart data={stats.monthlyApprovals} kind="orders"/></div></div></CardContent></Card>
      <Card><CardHeader><CardTitle>Popular categories</CardTitle><CardDescription>Categories with the most paid orders.</CardDescription></CardHeader><CardContent>{stats.popularCategories.length ? <ol className="space-y-3">{stats.popularCategories.map((item, index) => <li key={item.category} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-muted text-xs font-semibold">{index + 1}</span><span className="min-w-0 flex-1 truncate text-sm font-medium">{item.category}</span><span className="text-sm text-muted-foreground">{item.orders} orders</span></li>)}</ol> : <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">Paid orders will populate category analytics.</p>}</CardContent></Card>
    </section>
    <section className="rounded-2xl border bg-card p-5">
      <div className="mb-4 flex items-center justify-between"><div><h2 className="font-semibold">Recent seller applications</h2><p className="text-sm text-muted-foreground">Latest applicants and review status.</p></div><Link className="text-sm font-medium text-orange-700 dark:text-orange-400" href="/dashboard/admin/sellers">Review queue</Link></div>
      {stats.recentApplications.length ? <ul className="divide-y">{stats.recentApplications.map((application) => <li key={application._id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-semibold">{application.businessName}</p><p className="mt-1 truncate text-xs text-muted-foreground">{application.applicant?.name || application.applicant?.email || "Applicant"} · {new Date(application.createdAt).toLocaleDateString()}</p>{application.status === "rejected" && application.rejectionReason && <p className="mt-1 line-clamp-1 text-xs text-red-700">Reason: {application.rejectionReason}</p>}</div><Status value={application.status}/></li>)}</ul> : <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No seller applications have been submitted.</p>}
    </section>
    <p className="text-xs text-muted-foreground">Verified revenue across all paid transactions: {currency(stats.revenue)}.</p>
  </>
}
