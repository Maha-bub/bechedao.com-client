import Link from "next/link"

import { AppSidebar } from "@/app/components/dashboard/app-sidebar"
import { NotificationBell } from "@/app/components/dashboard/notification-bell"
import { Profile } from "@/app/components/profile"
import { Badge } from "@/components/ui/badge"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { ROLE_LABEL } from "@/lib/dashboard"
import { requireRole } from "@/lib/require-role"

/**
 * Dashboard shell: server-checked session, then a role-based sidebar
 * (shadcn <Sidebar/>) plus an inset with a top bar. The site header is
 * hidden on /dashboard routes (see app/components/header.tsx).
 */
export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { session, role } = await requireRole()
  const sellerPending = role === "seller" && session.user.sellerStatus !== "approved"

  return (
    <SidebarProvider>
      {!sellerPending && <AppSidebar role={role} name={session.user.name ?? ""} email={session.user.email} image={session.user.image} />}

      <SidebarInset>
        <div className="sticky top-[var(--site-header-h,3.75rem)] z-10 flex h-14 items-center gap-3 border-b bg-background px-4">
          {!sellerPending && <SidebarTrigger />}
          <span className="text-sm font-semibold">Dashboard</span>
          <Badge className="bg-orange-500/10 text-orange-600 dark:text-orange-400">{ROLE_LABEL[role]}</Badge>
          {!sellerPending && (
            <div className="ml-auto flex items-center gap-2">
              <NotificationBell />
              <Profile />
            </div>
          )}
          {sellerPending && <Link className="ml-auto text-sm underline" href="/">Back to store</Link>}
        </div>

        <div className="flex-1 p-4 md:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
