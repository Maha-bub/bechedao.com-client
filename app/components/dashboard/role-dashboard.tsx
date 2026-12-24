import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { AdminAnalytics } from "@/app/components/dashboard/admin-analytics"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DASHBOARD_SECTIONS,
  ROLE_LABEL,
  dashboardSectionHref,
  type Role,
} from "@/lib/dashboard"
import type { AdminDashboardStats, DashboardStats } from "@/lib/types"

function firstName(name: string | null | undefined, email: string) {
  const source = (name ?? "").trim()
  if (source) return source.split(/\s+/)[0]
  return email.split("@")[0]
}

function value(stats: DashboardStats | undefined, key: string, fallback = 0) {
  const result = stats?.[key]
  return typeof result === "number" ? result : fallback
}

function cards(role: Role, stats?: DashboardStats) {
  const currency = (amount: number) => `৳${amount.toLocaleString()}`
  if (role === "user") return [
    { label: "Orders", value: String(value(stats, "totalOrders")), hint: "Orders you have placed" },
    { label: "Wishlist", value: String(value(stats, "wishlistCount")), hint: "Items saved for later" },
    { label: "Spent", value: currency(value(stats, "totalSpent")), hint: "Paid orders" },
    { label: "Reviews", value: String(Array.isArray(stats?.recentReviews) ? stats.recentReviews.length : 0), hint: "Recent reviews" },
  ]
  if (role === "seller") {
    const statuses = stats?.listingsByStatus as Record<string, number> | undefined
    return [
      { label: "Listings", value: String(Object.values(statuses ?? {}).reduce((sum, count) => sum + count, 0)), hint: "Your active and reviewed listings" },
      { label: "Orders received", value: String(value(stats, "ordersReceived")), hint: "Sales orders" },
      { label: "Revenue", value: currency(value(stats, "revenue")), hint: "Paid orders" },
      { label: "To ship", value: String(value(stats, "pendingShipments")), hint: "Confirmed orders awaiting shipment" },
    ]
  }
  const sellers = stats?.sellers as Record<string, number> | undefined
  const listingStatus = stats?.listingsByStatus as Record<string, number> | undefined
  return [
    { label: "Users", value: String(value(stats, "totalUsers")), hint: `${sellers?.approved ?? 0} approved sellers` },
    { label: "Listings", value: String(Object.values(listingStatus ?? {}).reduce((sum, count) => sum + count, 0)), hint: `${listingStatus?.pending ?? 0} need review` },
    { label: "Orders", value: String(value(stats, "totalOrders")), hint: "Marketplace orders" },
    { label: "Revenue", value: currency(value(stats, "revenue")), hint: `${value(stats, "pendingApplications")} seller applications pending` },
  ]
}

/**
 * Role-based dashboard body shared by /dashboard/user,
 * /dashboard/seller and /dashboard/admin.
 */
export function RoleDashboard({
  role,
  name,
  email,
  stats,
}: {
  role: Role
  name: string
  email: string
  stats?: DashboardStats
}) {
  const overviewStats = cards(role, stats)
  const sections = DASHBOARD_SECTIONS[role]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome back, {firstName(name, email)}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s going on with your{" "}
          {ROLE_LABEL[role].toLowerCase()} account.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((stat) => (
          <Card key={stat.label} className="gap-2 py-5">
            <CardHeader className="px-5">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 text-sm text-muted-foreground">
              {stat.hint}
            </CardContent>
          </Card>
        ))}
      </div>

      <section aria-label="Quick links" className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          Quick links
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <Link
                key={section.slug}
                href={dashboardSectionHref(role, section.slug)}
                className="group flex items-center gap-3 rounded-xl border bg-card p-4 outline-none transition-colors hover:border-orange-500/40 hover:bg-orange-500/5 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold">
                    {section.label}
                  </span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {section.description}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-orange-500"
                />
              </Link>
            )
          })}
        </div>
      </section>
      {Array.isArray(stats?.recentOrders) && stats.recentOrders.length > 0 && (
        <section className="rounded-2xl border bg-card p-5">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Recent orders</h2><Link href={dashboardSectionHref(role, role === "seller" ? "sales" : "orders")} className="text-sm font-medium text-orange-600">View all</Link></div>
          <div className="divide-y">{(stats.recentOrders as Record<string, unknown>[]).map((order, index) => <div key={String(order._id ?? index)} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span className="font-medium">{String(order.title ?? "Order")}</span><span className="text-muted-foreground">{String(order.status ?? "")}</span><span>৳{Number(order.price ?? 0).toLocaleString()}</span></div>)}</div>
        </section>
      )}
      {role === "seller" && Array.isArray(stats?.monthlyRevenue) && <section className="rounded-2xl border bg-card p-5"><h2 className="font-semibold">Monthly revenue</h2><div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">{(stats.monthlyRevenue as { month: string; revenue: number }[]).map((item) => <div key={item.month} className="rounded-lg bg-muted/50 p-3"><p className="text-xs text-muted-foreground">{item.month}</p><p className="mt-1 text-sm font-semibold">৳{item.revenue.toLocaleString()}</p></div>)}</div></section>}
      {role === "admin" && Array.isArray(stats?.monthlyOrders) && <section className="rounded-2xl border bg-card p-5"><h2 className="font-semibold">Monthly orders</h2><div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">{(stats.monthlyOrders as { month: string; count: number }[]).map((item) => <div key={item.month} className="rounded-lg bg-muted/50 p-3"><p className="text-xs text-muted-foreground">{item.month}</p><p className="mt-1 text-sm font-semibold">{item.count} orders</p></div>)}</div></section>}
      {role === "admin" && stats && <AdminAnalytics stats={stats as AdminDashboardStats} />}
    </div>
  )
}
