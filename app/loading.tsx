import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return <main aria-label="Loading marketplace" className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6"><Skeleton className="h-12 w-2/3"/><Skeleton className="h-5 w-1/2"/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <Skeleton key={index} className="aspect-[4/3] rounded-2xl"/>)}</div></main>
}
