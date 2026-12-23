import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminSellersPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="sellers" expectedRole="admin" searchParams={searchParams.then((value) => value)}/> }
