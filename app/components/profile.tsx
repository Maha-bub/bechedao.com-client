"use client"

import Link from "next/link"
import * as React from "react"

import { Button } from "@/components/ui/button"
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

/**
 * Header account control.
 * Signed in  -> avatar icon only, name and role exposed to screen readers.
 * Signed out -> "Sign in" and "Register" buttons.
 */
export function Profile({ className }: { className?: string }) {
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

  const label = `${user.name ?? user.email}${
    user.role ? ` — ${roleLabel(user.role)}` : ""
  }`

  return (
    <span
      title={label}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-xs font-semibold text-white",
        className
      )}
    >
      <span aria-hidden="true">{initials(user.name) || "?"}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}
