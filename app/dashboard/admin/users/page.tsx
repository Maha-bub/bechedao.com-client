import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminUsersPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="users" expectedRole="admin" searchParams={searchParams.then((value) => value)}/> }
