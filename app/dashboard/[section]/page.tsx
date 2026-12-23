import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

export default async function DashboardSectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ section }, query] = await Promise.all([params, searchParams])
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  return <DashboardSectionView slug={section} expectedRole={normalizeRole(session.user.role)} searchParams={query}/>
}
