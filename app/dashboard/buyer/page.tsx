import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

// Buyer dashboard — only buyers land here; other roles go to their own.
export default async function BuyerDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "buyer") redirect(`/dashboard/${role}`)

  return (
    <RoleDashboard
      role="buyer"
      name={session.user.name ?? ""}
      email={session.user.email}
    />
  )
}
