import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { getDashboardStats } from "@/lib/api/api"

// User dashboard — only users land here; other roles go to their own.
export default async function UserDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "user") redirect(`/dashboard/${role}`)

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
