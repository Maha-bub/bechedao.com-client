import "server-only"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { normalizeRole, type Role } from "@/lib/dashboard"

/**
 * The single server-side gate for private pages (section 6): no
 * session goes to sign-in, a different role goes back to the
 * visitor's own dashboard. Returns the session so pages can keep
 * doing ownership checks (and the normalized role for display).
 */
export async function requireRole(...roles: Role[]) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (roles.length > 0 && !roles.includes(role)) redirect(`/dashboard/${role}`)

  return { session, role }
}
