import { redirect } from "next/navigation"

import { requireRole } from "@/lib/require-role"

/**
 * /dashboard is the entry point: check the session, work out the role
 * and send the user to their own dashboard (/dashboard/user,
 * /dashboard/seller or /dashboard/admin).
 */
export default async function DashboardPage() {
  const { role } = await requireRole()
  redirect(`/dashboard/${role}`)
}
