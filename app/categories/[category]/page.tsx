import Link from "next/link"
import { ListingCard } from "@/app/components/listing-card"
import { getListings } from "@/lib/api/api"

type Search = Promise<Record<string, string | string[] | undefined>>

const FILTER_KEYS = ["search", "condition", "location", "minPrice", "maxPrice", "sort", "page"]

/**
 * One category's listings. Search/filter/sort/page live in the URL
 * (section 5); the category itself comes from the path segment.
 */
export default async function CategoryPage({ params, searchParams }: { params: Promise<{ category: string }>; searchParams: Search }) {
  const [{ category: raw }, query] = await Promise.all([params, searchParams])
  const category = decodeURIComponent(raw)
  const filters = new URLSearchParams()
  for (const key of FILTER_KEYS) {
    const value = query[key]
    if (typeof value === "string" && value) filters.set(key, value)
  }
  const apiQuery = new URLSearchParams(filters)
  apiQuery.set("category", category)
  apiQuery.set("limit", "12")
  const result = await getListings(apiQuery.toString())
  const basePath = `/categories/${encodeURIComponent(category)}`
  const page = result.meta?.page ?? 1
  const totalPages = result.meta?.totalPages ?? 1
  const pageHref = (next: number) => {
    const link = new URLSearchParams(filters)
    link.set("page", String(next))
    return `${basePath}?${link.toString()}`
  }
  return <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 sm:px-6"><p className="text-sm font-semibold text-orange-600">Category</p><h1 className="mt-2 text-4xl font-bold">{category}</h1>
    <form action={basePath} className="mt-8 grid gap-3 rounded-2xl border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4"><label className="text-xs font-medium text-muted-foreground">Search<input name="search" defaultValue={typeof query.search === "string" ? query.search : ""} placeholder="What are you looking for?" className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><label className="text-xs font-medium text-muted-foreground">Condition<select name="condition" defaultValue={typeof query.condition === "string" ? query.condition : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"><option value="">Any condition</option>{[["new", "New"], ["like-new", "Like new"], ["used", "Used"], ["refurbished", "Refurbished"]].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><label className="text-xs font-medium text-muted-foreground">Location<input name="location" defaultValue={typeof query.location === "string" ? query.location : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><label className="text-xs font-medium text-muted-foreground">Minimum price<input name="minPrice" type="number" min="0" defaultValue={typeof query.minPrice === "string" ? query.minPrice : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><label className="text-xs font-medium text-muted-foreground">Maximum price<input name="maxPrice" type="number" min="0" defaultValue={typeof query.maxPrice === "string" ? query.maxPrice : ""} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"/></label><label className="text-xs font-medium text-muted-foreground">Sort<select name="sort" defaultValue={typeof query.sort === "string" ? query.sort : "newest"} className="mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground"><option value="newest">Newest</option><option value="popular">Popular</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select></label><button className="self-end rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">Apply filters</button></form>
    <div className="mt-8">{!result.success ? <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-8 text-center text-sm">Listings could not be loaded. Please try again shortly.</p> : result.data?.length ? <><p className="mb-4 text-sm text-muted-foreground">{result.meta?.total ?? result.data.length} listings</p><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{result.data.map((item) => <ListingCard key={item._id} listing={item}/>)}</div><nav aria-label="Listing pages" className="mt-8 flex items-center justify-center gap-4">{page > 1 && <Link className="rounded-lg border px-4 py-2" href={pageHref(page - 1)}>Previous</Link>}<span className="py-2 text-sm">Page {page} of {totalPages}</span>{page < totalPages && <Link className="rounded-lg border px-4 py-2" href={pageHref(page + 1)}>Next</Link>}</nav></> : <div className="rounded-2xl border border-dashed p-12 text-center"><h2 className="text-xl font-semibold">No listings in this category yet</h2><p className="mt-2 text-sm text-muted-foreground">Try different keywords or clear one of the filters.</p></div>}</div>
  </main>
}
