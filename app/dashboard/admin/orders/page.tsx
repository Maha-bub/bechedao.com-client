import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminOrdersPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="orders" expectedRole="admin" searchParams={searchParams}/> }
