import { headers } from "next/headers"
import { redirect } from "next/navigation"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { DASHBOARD_SECTIONS, normalizeRole } from "@/lib/dashboard"

/**
 * One route handles every dashboard section: /dashboard/orders,
 * /dashboard/listings, /dashboard/users, ... The section is validated
 * against the signed-in user's role, otherwise we send them back to the
 * overview.
 */
export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section: slug } = await params

  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/sign-in")

  const role = normalizeRole(session.user.role)
  const section = DASHBOARD_SECTIONS[role].find((s) => s.slug === slug)
  if (!section) redirect(`/dashboard/${role}`)

  const Icon = section.icon

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold">{section.label}</h1>
          <p className="text-muted-foreground">{section.description}</p>
        </div>
      </div>

      <Card className="items-center justify-center gap-3 py-14 text-center">
        <CardContent className="flex flex-col items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <p className="font-semibold">Nothing here yet</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            This area will fill up with your {section.label.toLowerCase()} soon.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
