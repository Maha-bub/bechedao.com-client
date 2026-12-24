import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
import { requireRole } from "@/lib/require-role"

export default async function DashboardSectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [{ section }, query] = await Promise.all([params, searchParams])
  const { role } = await requireRole()
  return <DashboardSectionView slug={section} expectedRole={role} searchParams={query}/>
}
