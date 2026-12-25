import { redirect, notFound } from "next/navigation"
import { ListingForm } from "@/app/components/dashboard/dashboard-actions"
import { getCategories, getListing, getMyProfile } from "@/lib/api/api"
import { PremiumPanel } from "@/app/components/dashboard/premium-panel"
import { requireRole } from "@/lib/require-role"

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { session } = await requireRole("seller")
  if (session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const profile = await getMyProfile()
  if (!profile.success) return <PremiumPanel active={false} available={false}/>
  if (profile.data?.premiumStatus !== "active") return <PremiumPanel active={false} priceBdt={profile.data?.premiumPriceBdt}/>
  const { id } = await params
  const [listingResult, categoryResult] = await Promise.all([getListing(id, true), getCategories()])
  if (!listingResult.success || !listingResult.data || listingResult.data.sellerId !== session.user.id) notFound()
  return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Edit listing</h1><p className="text-sm text-muted-foreground">Saving changes sends this listing back for review.</p></div><ListingForm categories={(categoryResult.data ?? []).map((item) => item.name)} listing={listingResult.data}/></div>
}
