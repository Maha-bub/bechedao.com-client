import { redirect } from "next/navigation"
import { ListingForm } from "@/app/components/dashboard/dashboard-actions"
import { getCategories } from "@/lib/api/api"
import { getMyProfile } from "@/lib/api/api"
import { PremiumPanel } from "@/app/components/dashboard/premium-panel"
import { requireRole } from "@/lib/require-role"

export default async function CreateListingPage() {
  const { session } = await requireRole("seller")
  if (session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const profile = await getMyProfile()
  if (!profile.success) return <PremiumPanel active={false} available={false}/>
  if (profile.data?.premiumStatus !== "active") return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Create listing</h1><p className="text-sm text-muted-foreground">Activate seller premium to create products.</p></div><PremiumPanel active={false} priceBdt={profile.data?.premiumPriceBdt}/></div>
  const result = await getCategories()
  return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Create listing</h1><p className="text-sm text-muted-foreground">New listings go to the admin review queue.</p></div>{result.data?.length ? <ListingForm categories={result.data.map((item) => item.name)}/> : <p className="rounded-xl border p-5 text-sm text-muted-foreground">Categories are not available yet. Please try again later.</p>}</div>
}
