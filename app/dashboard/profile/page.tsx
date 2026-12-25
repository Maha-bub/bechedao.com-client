import { redirect } from "next/navigation"

import { ProfilePanel } from "@/app/components/dashboard/profile-panel"
import { ROLE_LABEL } from "@/lib/dashboard"
import { getMyProfile } from "@/lib/api/api"
import { requireRole } from "@/lib/require-role"

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
})

export default async function ProfilePage() {
  const { session, role } = await requireRole()
  if (role === "seller" && session.user.sellerStatus !== "approved") redirect("/dashboard/seller")
  const profile = await getMyProfile()

  return (
    <ProfilePanel
      user={{
        name: session.user.name ?? "",
        image: session.user.image ?? "",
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
