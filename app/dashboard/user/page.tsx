import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { getDashboardStats } from "@/lib/api/api"
import { requireRole } from "@/lib/require-role"

// User dashboard — only users land here; other roles go to their own.
export default async function UserDashboardPage() {
  const { session } = await requireRole("user")

  const stats = await getDashboardStats("user")
  return (
    <RoleDashboard
      role="user"
      name={session.user.name ?? ""}
      email={session.user.email}
      stats={stats.data ?? undefined}
    />
  )
}
