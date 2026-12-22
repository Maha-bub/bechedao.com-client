"use client"

import Link from "next/link"
import { User } from "lucide-react"
import * as React from "react"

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

const iconClass =
  "flex size-9 items-center justify-center rounded-full outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

/**
 * Account control in the header. Signed out -> person icon linking to
 * sign-in. Signed in -> avatar with the member's name and role.
 */
export function Profile({ className }: { className?: string }) {
  const { data, isPending } = authClient.useSession()
  const user = data?.user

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
      <Link
        href="/sign-in"
        aria-label="Sign in"
        className={cn(iconClass, className)}
      >
        <User className="size-5" strokeWidth={1.75} />
      </Link>
    )
  }

  const label = `${user.name ?? user.email}${user.role ? ` — ${roleLabel(user.role)}` : ""}`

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
