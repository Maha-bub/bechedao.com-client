import { AdminOverviewError } from "@/app/components/dashboard/admin-overview-error"
import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { getAdminDashboardStats, getAdminListings, getAdminUsers, getSellerApplications } from "@/lib/api/api"
import { requireRole } from "@/lib/require-role"

export default async function AdminDashboardPage() {
  const { session } = await requireRole("admin")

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
  return <RoleDashboard role="admin" name={session.user.name ?? ""} email={session.user.email} stats={stats}/>
}
