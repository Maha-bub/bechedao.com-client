import { headers } from "next/headers"
import { redirect, notFound } from "next/navigation"
import { ListingForm } from "@/app/components/dashboard/dashboard-actions"
import { getCategories, getListing, getMyProfile } from "@/lib/api/api"
import { PremiumPanel } from "@/app/components/dashboard/premium-panel"
import { auth } from "@/lib/auth"

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  if (session.user.role !== "seller") redirect(`/dashboard/${session.user.role === "admin" ? "admin" : "user"}`)
  if (session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const profile = await getMyProfile()
  if (!profile.success) return <PremiumPanel active={false} available={false}/>
  if (profile.data?.premiumStatus !== "active") return <PremiumPanel active={false}/>
  const { id } = await params
  const [listingResult, categoryResult] = await Promise.all([getListing(id, true), getCategories()])
  if (!listingResult.success || !listingResult.data || listingResult.data.sellerId !== session.user.id) notFound()
  return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Edit listing</h1><p className="text-sm text-muted-foreground">Saving changes sends this listing back for review.</p></div><ListingForm categories={(categoryResult.data ?? []).map((item) => item.name)} listing={listingResult.data}/></div>
}
