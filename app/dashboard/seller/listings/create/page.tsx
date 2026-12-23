import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { ListingForm } from "@/app/components/dashboard/dashboard-actions"
import { getCategories } from "@/lib/api/api"
import { auth } from "@/lib/auth"

export default async function CreateListingPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  if (session.user.role !== "seller") redirect(`/dashboard/${session.user.role === "admin" ? "admin" : "user"}`)
  if (session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const result = await getCategories()
  return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Create listing</h1><p className="text-sm text-muted-foreground">New listings go to the admin review queue.</p></div>{result.data?.length ? <ListingForm categories={result.data.map((item) => item.name)}/> : <p className="rounded-xl border p-5 text-sm text-muted-foreground">Categories are not available yet. Please try again later.</p>}</div>
}
