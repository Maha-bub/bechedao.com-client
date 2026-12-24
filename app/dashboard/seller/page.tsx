import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { SellerApplicationForm } from "@/app/components/dashboard/dashboard-actions"
import { PremiumPanel } from "@/app/components/dashboard/premium-panel"
import { RoleDashboard } from "@/app/components/dashboard/role-dashboard"
import { auth } from "@/lib/auth"
import { getDashboardStats, getMyProfile, getMySellerApplication } from "@/lib/api/api"
import { normalizeRole } from "@/lib/dashboard"
import type { SellerApplication } from "@/lib/types"

export default async function SellerDashboardPage({ searchParams }: { searchParams: Promise<{ premium?: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")
  const role = normalizeRole(session.user.role)
  if (role !== "seller") redirect(`/dashboard/${role}`)

  if (session.user.sellerStatus !== "approved") {
    const applicationResult = await getMySellerApplication()
    const application = applicationResult.data as SellerApplication | null
    const rejected = session.user.sellerStatus === "rejected"
    const needsDetails = application?.status === "pending" && !application.businessName
    return <div className="mx-auto max-w-2xl space-y-4"><div className="rounded-2xl border bg-card p-8"><p className="text-sm font-semibold text-orange-600">Seller account</p><h1 className="mt-2 text-3xl font-bold">{rejected ? "Application needs an update" : "Application under review"}</h1><p className="mt-3 text-muted-foreground">{rejected ? "Your seller application was rejected. Submit updated details to apply again." : needsDetails ? "Complete your business details so the admin can review your application." : "We’re reviewing your seller details. Your seller tools will be available after approval."}</p></div>{(rejected || needsDetails) && <SellerApplicationForm/>}</div>
  }

  const [stats, profile] = await Promise.all([getDashboardStats("seller"), getMyProfile()])
  return <div className="space-y-6"><PremiumPanel active={profile.data?.premiumStatus === "active"} available={profile.success} success={(await searchParams).premium === "success"}/><RoleDashboard role="seller" name={session.user.name ?? ""} email={session.user.email} stats={stats.data ?? undefined}/></div>
}
