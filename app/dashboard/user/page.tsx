import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

// User dashboard — only users land here; other roles go to their own.
export default async function UserDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "user") redirect(`/dashboard/${role}`)

  return (
    <RoleDashboard
      role="user"
      name={session.user.name ?? ""}
      email={session.user.email}
    />
  )
}
