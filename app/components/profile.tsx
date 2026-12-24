"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { cn } from "cn"
import { LogOut, User as UserIcon } from "lucide-react"

function initials(name: string | null | undefined) {
  return (name ?? "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function roleLabel(role: string | null | undefined) {
  if (role === "seller") return "Seller"
  if (role === "admin") return "Admin"
  return "User"
}

/**
 * Header account control.
 * Signed in  -> avatar icon opening a dropdown with profile info + sign out.
 * Signed out -> "Sign in" and "Register" buttons.
 */
export function Profile({ className }: { className?: string }) {
  const router = useRouter()
  const { data, isPending } = authClient.useSession()
  const user = data?.user

  // Skeleton keeps the header height stable while the session resolves.
  if (isPending) {
    return (
      <span
        aria-hidden="true"
        className={cn("size-9 animate-pulse rounded-full bg-muted", className)}
      />
    )
  }

  if (!user) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Button
          variant="ghost"
          size="sm"
          render={<Link href="/sign-in" />}
        >
          Sign in
        </Button>
        <Button size="sm" render={<Link href="/sign-up" />}>
          Register
        </Button>
      </div>
    )
  }

  async function onSignOut() {
    const { error } = await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.add({
            type: "success",
            title: "Signed out",
            description: "Come back soon.",
          })
          router.push("/sign-in")
          router.refresh()
        },
      },
    })

    if (error) {
      toast.add({
        type: "error",
        priority: "high",
        title: "Couldn't sign out",
        description: "Try again in a moment.",
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name ?? user.email}`}
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white outline-none transition-colors hover:bg-orange-600 focus-visible:ring-3 focus-visible:ring-ring/50",
          className
        )}
      >
        <span aria-hidden="true">{initials(user.name) || "?"}</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-60">
        {/* Base UI's GroupLabel requires a Group ancestor (error #31). */}
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5">
            <span className="flex flex-col gap-0.5">
              <span className="truncate text-sm font-semibold text-foreground">
                {user.name || user.email}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {user.email}
              </span>
              <span
                className={cn(
                  "mt-1.5 w-fit rounded px-1.5 py-0.5 text-[11px] font-medium",
                  user.role === "admin"
                    ? "bg-red-500/10 text-red-600 dark:text-red-400"
                    : "bg-orange-500/10 text-orange-600 dark:text-orange-400"
                )}
              >
                {roleLabel(user.role)}
              </span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          render={<Link href="/dashboard/profile" />}
          className="gap-2"
        >
          <UserIcon aria-hidden="true" className="size-4" />
          Profile
        </DropdownMenuItem>

        <DropdownMenuItem render={<Link href="/dashboard" />} className="gap-2">
          Dashboard
        </DropdownMenuItem>
        {user.role === "seller" && (
          <DropdownMenuItem render={<Link href="/dashboard/seller/listings" />} className="gap-2">
            My listings
          </DropdownMenuItem>
        )}
        {user.role === "user" && (
          <DropdownMenuItem render={<Link href="/dashboard/user/orders" />} className="gap-2">
            My orders
          </DropdownMenuItem>
        )}
        {user.role === "seller" && (
          <DropdownMenuItem render={<Link href="/dashboard/seller/purchases" />} className="gap-2">
            My orders
          </DropdownMenuItem>
        )}

        <DropdownMenuItem
          variant="destructive"
          onClick={onSignOut}
          className="gap-2"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
