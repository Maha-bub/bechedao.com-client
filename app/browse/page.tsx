import Link from "next/link"
import { ListingCard } from "@/app/components/listing-card"
import { getCategories, getListings } from "@/lib/api/api"

type Search = Promise<Record<string, string | string[] | undefined>>

export default async function BrowsePage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams
  const query = new URLSearchParams()
  for (const key of ["search", "category", "condition", "location", "minPrice", "maxPrice", "sort", "page"]) {
    const value = params[key]
    if (typeof value === "string" && value) query.set(key, value)
  }
  query.set("limit", "12")
  const [listings, categories] = await Promise.all([getListings(query.toString()), getCategories()])
  return <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 sm:px-6">
    <p className="text-sm font-semibold text-orange-600">The marketplace</p><h1 className="mt-2 text-4xl font-bold">Browse listings</h1><p className="mt-2 text-muted-foreground">Find a useful thing with a little more history.</p>
    <form action="/browse" className="mt-8 grid gap-3 rounded-2xl border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5"><label className="text-xs font-medium text-muted-foreground">Search<input name="search" defaultValue={typeof params.search === "string" ? params.search : ""} placeholder="What are you looking for?" className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><label className="text-xs font-medium text-muted-foreground">Category<select name="category" defaultValue={typeof params.category === "string" ? params.category : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"><option value="">All categories</option>{(categories.data ?? []).map((category) => <option key={category._id}>{category.name}</option>)}</select></label><label className="text-xs font-medium text-muted-foreground">Condition<select name="condition" defaultValue={typeof params.condition === "string" ? params.condition : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"><option value="">Any condition</option>{["new", "like new", "good", "fair"].map((condition) => <option key={condition}>{condition}</option>)}</select></label><label className="text-xs font-medium text-muted-foreground">Location<input name="location" defaultValue={typeof params.location === "string" ? params.location : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><button className="self-end rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Apply filters</button></form>
    <div className="mt-8">{listings.success && listings.data?.length ? <><p className="mb-4 text-sm text-muted-foreground">{listings.meta?.total ?? listings.data.length} listings</p><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{listings.data.map((item) => <ListingCard key={item._id} listing={item}/>)}</div><nav aria-label="Listing pages" className="mt-8 flex justify-center gap-4"><Link className="rounded-lg border px-4 py-2" href={`/browse?${new URLSearchParams({ ...Object.fromEntries(query), page: String(Math.max(1, Number(params.page ?? 1) - 1)) })}`}>Previous</Link><span className="py-2 text-sm">Page {listings.meta?.page ?? 1} of {listings.meta?.totalPages ?? 1}</span><Link className="rounded-lg border px-4 py-2" href={`/browse?${new URLSearchParams({ ...Object.fromEntries(query), page: String(Number(params.page ?? 1) + 1) })}`}>Next</Link></nav></> : <div className="rounded-2xl border border-dashed p-12 text-center"><h2 className="text-xl font-semibold">No listings found</h2><p className="mt-2 text-sm text-muted-foreground">Try different keywords or clear one of the filters.</p></div>}</div>
  </main>
}
