import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"
import { getDashboardStats } from "@/lib/api/api"

// Admin dashboard — only admins land here; other roles go to their own.
export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "admin") redirect(`/dashboard/${role}`)

  const stats = await getDashboardStats("admin")
  return (
    <RoleDashboard
      role="admin"
      name={session.user.name ?? ""}
      email={session.user.email}
      stats={stats.data ?? undefined}
    />
  )
}
