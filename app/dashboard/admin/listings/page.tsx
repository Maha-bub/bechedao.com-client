import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminListingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="listings" expectedRole="admin" searchParams={searchParams.then((value) => value)}/> }
