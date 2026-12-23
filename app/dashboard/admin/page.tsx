import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { AdminOverview } from "@/app/components/dashboard/admin-overview"
import { AdminOverviewError } from "@/app/components/dashboard/admin-overview-error"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { getAdminDashboardStats } from "@/lib/api/api"

export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  const role = normalizeRole(session.user.role)
  if (role !== "admin") redirect(`/dashboard/${role}`)

  const result = await getAdminDashboardStats()
  if (!result.success || !result.data) {
    return <AdminOverviewError message={result.message || "Could not load admin statistics."}/>
  }

  return <AdminOverview name={session.user.name ?? ""} email={session.user.email} stats={result.data}/>
}
