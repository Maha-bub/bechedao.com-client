import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminCategoriesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="categories" expectedRole="admin" searchParams={searchParams}/> }
