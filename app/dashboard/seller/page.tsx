import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { getDashboardStats } from "@/lib/api/api"

// Seller dashboard — only sellers land here; other roles go to their own.
export default async function SellerDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "seller") redirect(`/dashboard/${role}`)

  if (session.user.sellerStatus !== "approved") {
    const rejected = session.user.sellerStatus === "rejected"
    return <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8"><p className="text-sm font-semibold text-orange-600">Seller account</p><h1 className="mt-2 text-3xl font-bold">{rejected ? "Application needs an update" : "Application under review"}</h1><p className="mt-3 text-muted-foreground">{rejected ? "Your seller application was not approved. Contact support if you need help with the next steps." : "We’re reviewing your seller details. Your seller tools will be available after approval."}</p></div>
  }
  const stats = await getDashboardStats("seller")
  return (
    <RoleDashboard
      role="seller"
      name={session.user.name ?? ""}
      email={session.user.email}
      stats={stats.data ?? undefined}
    />
  )
}
