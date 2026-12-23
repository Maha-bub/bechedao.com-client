"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { Logo } from "@/app/components/logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  DASHBOARD_SECTIONS,
  OVERVIEW_SECTION,
  dashboardSectionHref,
  ROLE_LABEL,
  type Role,
} from "@/lib/dashboard"

function initials(name: string | null | undefined, email: string) {
  const source = (name ?? "").trim() || email
  return (
    source
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  )
}

/**
 * Role-based dashboard navigation. Rendered by the server layout
 * (app/dashboard/layout.tsx) inside <SidebarProvider>.
 */
export function AppSidebar({
  role,
  name,
  email,
}: {
  role: Role
  name: string
  email: string
}) {
  const pathname = usePathname()
  // "Overview" lands on the visitor's own role dashboard.
  const overviewHref = dashboardSectionHref(role, "")
  const items = [
    { section: OVERVIEW_SECTION, href: overviewHref },
    ...DASHBOARD_SECTIONS[role].map((section) => ({
      section,
      href: dashboardSectionHref(role, section.slug),
    })),
  ]

  return (
    <Sidebar
      collapsible="icon"
      className="top-[var(--site-header-h,3.75rem)]"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href="/" />}
              tooltip="Back to store"
            >
              <Logo />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{ROLE_LABEL[role]} dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(({ section, href }) => {
                const active =
                  section.slug === ""
                    ? pathname === overviewHref || pathname === "/dashboard"
                    : pathname === href

                return (
                  <SidebarMenuItem key={section.slug || "overview"}>
                    <SidebarMenuButton
                      render={<Link href={href} />}
                      isActive={active}
                      tooltip={section.label}
                    >
                      <section.icon />
                      <span>{section.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <div className="flex items-center gap-2 p-2">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-[11px] font-semibold text-white"
          >
            {initials(name, email)}
          </span>
          <span className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
            <span className="truncate text-sm leading-tight font-medium">
              {name || email}
            </span>
            <span className="truncate text-xs leading-tight text-muted-foreground">
              {email}
            </span>
            <span className="mt-1 w-fit rounded bg-orange-500/10 px-1.5 py-0.5 text-[10px] font-medium text-orange-600 dark:text-orange-400">
              {ROLE_LABEL[role]}
            </span>
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
