"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Heart } from "lucide-react"
import { addToWishlist, removeFromWishlist } from "@/lib/api/api"
import { toast } from "@/components/ui/toast"
import { cn } from "cn"

type WishlistButtonProps = {
  listingId: string
  signedIn: boolean
  initialSaved: boolean
}

/**
 * Save/remove a listing from the wishlist. Visitors are sent to
 * sign-in first; the server decides ownership, this only toggles UI.
 */
export function WishlistButton({ listingId, signedIn, initialSaved }: WishlistButtonProps) {
  const router = useRouter()
  const [saved, setSaved] = useState(initialSaved)
  const [pending, startTransition] = useTransition()

  function toggle() {
    if (!signedIn) {
      router.push("/sign-in")
      return
    }
    startTransition(async () => {
      const result = saved ? await removeFromWishlist(listingId) : await addToWishlist(listingId)
      if (result.success) {
        setSaved(!saved)
        toast.add({
          type: "success",
          title: saved ? "Removed from wishlist" : "Saved to wishlist",
        })
      } else {
        toast.add({ type: "error", title: result.message || "Could not update your wishlist." })
      }
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={pending}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      aria-pressed={saved}
      className={cn(
        "flex items-center gap-2 rounded-xl border px-5 py-3 font-semibold transition-colors disabled:opacity-60",
        saved
          ? "border-red-500 text-red-600 dark:text-red-400"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Heart className={cn("size-5", saved && "fill-current")} aria-hidden="true" />
      {saved ? "Saved" : "Save"}
    </button>
  )
}
