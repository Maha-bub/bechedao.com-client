"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { authClient } from "@/lib/auth-client"
import { cn } from "cn"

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
  return "Buyer"
}

export function Profile({ className }: { className?: string }) {
  const router = useRouter()
  const { data, isPending } = authClient.useSession()
  const [signingOut, setSigningOut] = React.useState(false)

  const user = data?.user

  async function onSignOut() {
    setSigningOut(true)
    await authClient.signOut()
    router.push("/")
    router.refresh()
  }

  // Skeleton keeps the header height stable while the session resolves.
  if (isPending) {
    return (
      <div
        aria-hidden="true"
        className={cn("flex items-center gap-2", className)}
      >
        <span className="hidden h-8 w-24 animate-pulse rounded-lg bg-muted sm:block" />
        <span className="size-8 animate-pulse rounded-full bg-muted" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Button variant="ghost" size="sm" render={<Link href="/sign-in" />}>
          Sign in
        </Button>
        <Button size="sm" render={<Link href="/sign-up" />}>
          Register
        </Button>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="hidden flex-col items-end leading-tight sm:flex">
        <span className="max-w-32 truncate text-sm font-medium">
          {user.name}
        </span>
        <span className="text-xs text-muted-foreground">{user.email}</span>
      </div>

      <Badge variant="secondary" className="hidden sm:inline-flex">
        {roleLabel(user.role)}
      </Badge>

      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
      >
        {initials(user.name) || "?"}
      </span>

      <Button
        variant="ghost"
        size="sm"
        onClick={onSignOut}
        disabled={signingOut}
      >
        {signingOut ? "Signing out…" : "Sign out"}
      </Button>
    </div>
  )
}
