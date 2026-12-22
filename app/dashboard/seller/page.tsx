import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

// Seller dashboard — only sellers land here; other roles go to their own.
export default async function SellerDashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role !== "seller") redirect(`/dashboard/${role}`)

  return (
    <RoleDashboard
      role="seller"
      name={session.user.name ?? ""}
      email={session.user.email}
    />
  )
}
