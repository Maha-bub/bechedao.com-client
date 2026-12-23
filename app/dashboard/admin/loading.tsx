import { Skeleton } from "@/components/ui/skeleton"

export default function AdminDashboardLoading() {
  return <main aria-label="Loading admin dashboard" className="space-y-7"><div className="space-y-2"><Skeleton className="h-3 w-28"/><Skeleton className="h-9 w-64"/><Skeleton className="h-4 w-80"/></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 7 }, (_, index) => <Skeleton key={index} className="h-32 rounded-2xl"/>)}</div><div className="grid gap-5 xl:grid-cols-2"><Skeleton className="h-72 rounded-2xl"/><Skeleton className="h-72 rounded-2xl"/><Skeleton className="h-72 rounded-2xl"/><Skeleton className="h-72 rounded-2xl"/></div></main>
}
