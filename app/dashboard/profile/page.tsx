import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { ProfilePanel } from "@/app/components/dashboard/profile-panel"
import { auth } from "@/lib/auth"
import { normalizeRole, ROLE_LABEL } from "@/lib/dashboard"
import { getMyProfile } from "@/lib/api/api"

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
})

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  if (role === "seller" && session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const profile = await getMyProfile()

  return (
    <ProfilePanel
      user={{
        name: session.user.name ?? "",
        email: session.user.email,
        roleLabel: ROLE_LABEL[role],
        memberSince: dateFmt.format(new Date(session.user.createdAt)),
        emailVerified: session.user.emailVerified,
        phone: typeof profile.data?.phone === "string" ? profile.data.phone : "",
        address: typeof profile.data?.address === "string" ? profile.data.address : "",
      }}
    />
  )
}
