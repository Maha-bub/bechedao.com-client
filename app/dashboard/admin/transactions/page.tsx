import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminTransactionsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="transactions" expectedRole="admin" searchParams={searchParams}/> }
