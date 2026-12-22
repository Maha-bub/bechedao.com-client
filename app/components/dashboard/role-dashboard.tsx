import Link from "next/link"
import { ChevronRight } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DASHBOARD_SECTIONS,
  OVERVIEW_STATS,
  ROLE_LABEL,
  type Role,
} from "@/lib/dashboard"

function firstName(name: string | null | undefined, email: string) {
  const source = (name ?? "").trim()
  if (source) return source.split(/\s+/)[0]
  return email.split("@")[0]
}

/**
 * Role-based dashboard body shared by /dashboard/buyer,
 * /dashboard/seller and /dashboard/admin.
 */
export function RoleDashboard({
  role,
  name,
  email,
}: {
  role: Role
  name: string
  email: string
}) {
  const stats = OVERVIEW_STATS[role]
  const sections = DASHBOARD_SECTIONS[role]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome back, {firstName(name, email)}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s going on with your{" "}
          {ROLE_LABEL[role].toLowerCase()} account.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="gap-2 py-5">
            <CardHeader className="px-5">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent className="px-5 text-sm text-muted-foreground">
              {stat.hint}
            </CardContent>
          </Card>
        ))}
      </div>

      <section aria-label="Quick links" className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-muted-foreground">
          Quick links
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon
            return (
              <Link
                key={section.slug}
                href={`/dashboard/${section.slug}`}
                className="group flex items-center gap-3 rounded-xl border bg-card p-4 outline-none transition-colors hover:border-orange-500/40 hover:bg-orange-500/5 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold">
                    {section.label}
                  </span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {section.description}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-orange-500"
                />
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
