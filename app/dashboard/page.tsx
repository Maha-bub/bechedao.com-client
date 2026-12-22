import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

/**
 * /dashboard is the entry point: check the session, work out the role
 * and send the user to their own dashboard (/dashboard/buyer,
 * /dashboard/seller or /dashboard/admin).
 */
export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  redirect(`/dashboard/${normalizeRole(session.user.role)}`)
}
