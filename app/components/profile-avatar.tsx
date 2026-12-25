"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

function initials(name: string | null | undefined, email = "") {
  const source = (name ?? "").trim() || email
  return (
    source
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  )
}

export function ProfileAvatar({
  image,
  name,
  email,
  className,
}: {
  image?: string | null
  name?: string | null
  email?: string
  className?: string
}) {
  const [failedImage, setFailedImage] = React.useState("")
  const usableImage = image?.trim() || ""

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-orange-500 font-semibold text-white",
        className
      )}
    >
      {usableImage && failedImage !== usableImage ? (
        // User-provided URLs can come from any host, so they bypass Next's image optimizer.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={usableImage}
          alt=""
          className="size-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailedImage(usableImage)}
        />
      ) : (
        initials(name, email)
      )}
    </span>
  )
}
