import Link from "next/link"
import { getCategories } from "@/lib/api/api"

export default async function CategoriesPage() {
  const result = await getCategories()
  return <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-12 sm:px-6"><p className="text-sm font-semibold text-orange-600">Browse by interest</p><h1 className="mt-2 text-4xl font-bold">Categories</h1><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(result.data ?? []).map((category) => <Link key={category._id} href={`/categories/${encodeURIComponent(category.name)}`} className="rounded-2xl border bg-card p-6 transition hover:border-green-700"><h2 className="text-xl font-semibold">{category.name}</h2><p className="mt-2 text-sm text-muted-foreground">{category.description || `Explore ${category.name.toLowerCase()} listings.`}</p></Link>)}</div>{!result.data?.length && <p className="mt-8 text-muted-foreground">Categories are being prepared. Please check back soon.</p>}</main>
}
