import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
import { auth } from "@/lib/auth"
import { normalizeRole } from "@/lib/dashboard"

export default async function DashboardSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  return <DashboardSectionView slug={section} expectedRole={normalizeRole(session.user.role)}/>
}
