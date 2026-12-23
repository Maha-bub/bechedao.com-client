import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { AdminOverview } from "@/app/components/dashboard/admin-overview"
import { AdminOverviewError } from "@/app/components/dashboard/admin-overview-error"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { getAdminDashboardStats, getAdminListings, getAdminUsers, getSellerApplications } from "@/lib/api/api"

export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  const role = normalizeRole(session.user.role)
  if (role !== "admin") redirect(`/dashboard/${role}`)

  const [statsResult, usersResult, applicationsResult, listingsResult, pendingListingsResult] = await Promise.all([
    getAdminDashboardStats(),
    getAdminUsers({ limit: "1" }),
    getSellerApplications({ status: "pending", limit: "1" }),
    getAdminListings({ limit: "1" }),
    getAdminListings({ status: "pending", limit: "1" }),
  ])
  const failed = [usersResult, applicationsResult, listingsResult, pendingListingsResult].find((result) => !result.success)
  if (!statsResult.success || !statsResult.data || failed) {
    return <AdminOverviewError message={failed?.message || statsResult.message || "Could not load admin statistics."}/>
  }

  const stats = {
    ...statsResult.data,
    totalUsers: usersResult.meta?.total ?? 0,
    pendingApplications: applicationsResult.meta?.total ?? 0,
    totalListings: listingsResult.meta?.total ?? 0,
    totalPendingListings: pendingListingsResult.meta?.total ?? 0,
  }
  return <AdminOverview name={session.user.name ?? ""} email={session.user.email} stats={stats}/>
}
