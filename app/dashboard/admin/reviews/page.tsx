import { DashboardSectionView } from "@/app/components/dashboard/dashboard-section-view"
export default function AdminReviewsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) { return <DashboardSectionView slug="reviews" expectedRole="admin" searchParams={searchParams}/> }
