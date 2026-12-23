import { ListingCard } from "@/app/components/listing-card"
import { getListings } from "@/lib/api/api"

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: raw } = await params
  const category = decodeURIComponent(raw)
  const result = await getListings(new URLSearchParams({ category, limit: "50" }).toString())
  return <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 sm:px-6"><p className="text-sm font-semibold text-orange-600">Category</p><h1 className="mt-2 text-4xl font-bold">{category}</h1>{result.data?.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{result.data.map((item) => <ListingCard key={item._id} listing={item}/>)}</div> : <p className="mt-8 text-muted-foreground">No listings in this category yet.</p>}</main>
}
