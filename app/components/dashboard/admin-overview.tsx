import Link from "next/link"
import { ArrowUpRight, ClipboardList, Coins, PackageCheck, Store, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { AdminDashboardStats, RevenuePoint, TrendPoint } from "@/lib/types"

function Metric({ title, value, note, icon: Icon, href }: { title: string; value: string; note: string; icon: typeof Users; href: string }) {
  return <Link href={href} className="group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Card className="h-full transition-colors group-hover:border-primary/40"><CardHeader className="flex-row items-start justify-between gap-3"><div><CardDescription>{title}</CardDescription><CardTitle className="mt-2 text-3xl">{value}</CardTitle></div><span className="grid size-10 place-items-center rounded-xl bg-orange-500/10 text-orange-700 dark:text-orange-400"><Icon className="size-5" aria-hidden="true"/></span></CardHeader><CardContent className="flex items-center justify-between text-sm text-muted-foreground"><span>{note}</span><ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100"/></CardContent></Card></Link>
}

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

export function AdminOverview({ name, email, stats }: { name: string; email: string; stats: AdminDashboardStats }) {
  const displayName = name.trim().split(/\s+/)[0] || email.split("@")[0]
  const currency = (amount: number) => `৳${amount.toLocaleString()}`
  return <main className="space-y-7">
    <header><nav aria-label="Breadcrumb" className="mb-2 text-xs text-muted-foreground"><Link href="/dashboard">Dashboard</Link><span className="px-2">/</span><span aria-current="page">Overview</span></nav><p className="text-sm font-medium text-orange-700 dark:text-orange-400">Platform overview</p><h1 className="mt-1 text-3xl font-bold">Welcome, {displayName}</h1><p className="mt-2 text-sm text-muted-foreground">Live marketplace activity and moderation at a glance.</p></header>

    <section aria-label="Marketplace totals" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric title="Total users" value={stats.totalUsers.toLocaleString()} note="Registered accounts" icon={Users} href="/dashboard/admin/users"/>
      <Metric title="Total sellers" value={stats.totalSellers.toLocaleString()} note={`${stats.sellers.approved ?? 0} approved`} icon={Store} href="/dashboard/admin/sellers"/>
      <Metric title="Seller applications" value={stats.pendingApplications.toLocaleString()} note="Awaiting review" icon={ClipboardList} href="/dashboard/admin/sellers"/>
      <Metric title="Total listings" value={stats.totalListings.toLocaleString()} note={`${stats.totalPendingListings} pending review`} icon={PackageCheck} href="/dashboard/admin/listings"/>
      <Metric title="Pending listings" value={stats.totalPendingListings.toLocaleString()} note="Need an admin decision" icon={PackageCheck} href="/dashboard/admin/listings?status=pending"/>
      <Metric title="Total orders" value={stats.totalOrders.toLocaleString()} note="All order statuses" icon={ClipboardList} href="/dashboard/admin/orders"/>
      <Metric title="Verified revenue" value={currency(stats.revenue)} note="Successful paid transactions" icon={Coins} href="/dashboard/admin/transactions?status=paid"/>
    </section>

    <section className="grid gap-5 xl:grid-cols-2" aria-label="Marketplace analytics">
      <Card><CardHeader><CardTitle>Order trend</CardTitle><CardDescription>Orders created in the most recent six active months.</CardDescription></CardHeader><CardContent><OrderChart data={stats.monthlyOrders} kind="orders"/></CardContent></Card>
      <Card><CardHeader><CardTitle>Paid revenue</CardTitle><CardDescription>Revenue from payments confirmed as paid, grouped by month.</CardDescription></CardHeader><CardContent><OrderChart data={stats.monthlyRevenue} kind="revenue"/></CardContent></Card>
      <Card><CardHeader><CardTitle>Listings and seller approvals</CardTitle><CardDescription>Monthly submissions and approved seller applications.</CardDescription></CardHeader><CardContent><div className="grid gap-6 sm:grid-cols-2"><div><p className="mb-3 text-sm font-medium">Listings submitted</p><OrderChart data={stats.monthlyListings} kind="orders"/></div><div><p className="mb-3 text-sm font-medium">Seller approvals</p><OrderChart data={stats.monthlyApprovals} kind="orders"/></div></div></CardContent></Card>
      <Card><CardHeader><CardTitle>Popular categories</CardTitle><CardDescription>Categories with the most paid orders.</CardDescription></CardHeader><CardContent>{stats.popularCategories.length ? <ol className="space-y-3">{stats.popularCategories.map((item, index) => <li key={item.category} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full bg-muted text-xs font-semibold">{index + 1}</span><span className="min-w-0 flex-1 truncate text-sm font-medium">{item.category}</span><span className="text-sm text-muted-foreground">{item.orders} orders</span></li>)}</ol> : <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">Paid orders will populate category analytics.</p>}</CardContent></Card>
    </section>

    <section className="grid gap-5 xl:grid-cols-2">
      <Card><CardHeader className="flex-row items-center justify-between"><div><CardTitle>Recent orders</CardTitle><CardDescription>Latest marketplace orders.</CardDescription></div><Link className="text-sm font-medium text-orange-700 dark:text-orange-400" href="/dashboard/admin/orders">All orders</Link></CardHeader><CardContent>{stats.recentOrders.length ? <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead className="text-xs text-muted-foreground"><tr><th className="pb-3 font-medium">Item</th><th className="pb-3 font-medium">Buyer</th><th className="pb-3 font-medium">Status</th><th className="pb-3 text-right font-medium">Amount</th></tr></thead><tbody className="divide-y">{stats.recentOrders.map((order) => <tr key={order._id}><td className="max-w-44 truncate py-3 font-medium">{order.title}</td><td className="py-3">{order.buyer?.name || order.buyer?.email || "Buyer"}</td><td className="py-3"><Status value={order.status}/></td><td className="py-3 text-right">{currency(order.price)}</td></tr>)}</tbody></table></div> : <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No orders have been placed yet.</p>}</CardContent></Card>
      <Card><CardHeader className="flex-row items-center justify-between"><div><CardTitle>Recent seller applications</CardTitle><CardDescription>Latest applicants and review status.</CardDescription></div><Link className="text-sm font-medium text-orange-700 dark:text-orange-400" href="/dashboard/admin/sellers">Review queue</Link></CardHeader><CardContent>{stats.recentApplications.length ? <ul className="divide-y">{stats.recentApplications.map((application) => <li key={application._id} className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="min-w-0"><p className="truncate text-sm font-semibold">{application.businessName}</p><p className="mt-1 truncate text-xs text-muted-foreground">{application.applicant?.name || application.applicant?.email || "Applicant"} · {new Date(application.createdAt).toLocaleDateString()}</p>{application.status === "rejected" && application.rejectionReason && <p className="mt-1 line-clamp-1 text-xs text-red-700">Reason: {application.rejectionReason}</p>}</div><Status value={application.status}/></li>)}</ul> : <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">No seller applications have been submitted.</p>}</CardContent></Card>
    </section>
  </main>
}
