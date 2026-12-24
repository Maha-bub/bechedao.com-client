"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "@/components/ui/toast"
import { applyToBecomeSeller, changeOrderStatus, createCategory, createListing, createReview, decideSellerApplication, deleteCategory, deleteListing, deleteReview, promoteUser, removeFromWishlist, setListingFeatured, setListingStatus, setUserBanned, updateCategory, updateListing } from "@/lib/api/api"
import type { ListingInput } from "@/lib/types"

type Mutation = "delete-listing" | "approve-listing" | "reject-listing" | "mark-sold" | "feature-listing" | "unfeature-listing" | "ship-order" | "deliver-order" | "cancel-order" | "refund-order" | "approve-application" | "reject-application" | "ban-user" | "unban-user" | "promote-seller" | "delete-review" | "delete-category" | "remove-wishlist"

export function ReasonAction({ kind, id }: { kind: "listing" | "application"; id: string }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState("")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  async function reject() {
    setBusy(true)
    const result = kind === "listing" ? await setListingStatus(id, "rejected", reason.trim()) : await decideSellerApplication(id, "rejected", reason.trim())
    setBusy(false)
    setMessage(result.message)
    toast.add({ type: result.success ? "success" : "error", title: result.success ? "Rejected" : "Action failed", description: result.message })
    if (result.success) router.refresh()
  }
  return <div className="flex flex-wrap items-center gap-2"><button type="button" onClick={() => setOpen((current) => !current)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold">Reject</button>{open && <><input aria-label="Rejection reason" value={reason} onChange={(event) => setReason(event.target.value)} minLength={3} maxLength={500} required placeholder="Reason (3–500 characters)" className="w-52 rounded-lg border bg-background px-2 py-1.5 text-xs"/><button type="button" disabled={busy || reason.trim().length < 3} onClick={() => void reject()} className="rounded-lg bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground disabled:opacity-50">{busy ? "Saving…" : "Confirm rejection"}</button></>}{message && <span className="text-xs text-muted-foreground">{message}</span>}</div>
}

export function MutationButton({ mutation, id, label }: { mutation: Mutation; id: string; label?: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  async function run() {
    const destructive = ["delete-listing", "cancel-order", "refund-order", "ban-user", "delete-review", "delete-category", "reject-application", "reject-listing"].includes(mutation)
    if (destructive && !window.confirm("Are you sure you want to continue?")) return
    setBusy(true)
    const actions = {
      "delete-listing": () => deleteListing(id),
      "approve-listing": () => setListingStatus(id, "approved"),
      "reject-listing": () => setListingStatus(id, "rejected"),
      "mark-sold": () => setListingStatus(id, "sold"),
      "feature-listing": () => setListingFeatured(id, true),
      "unfeature-listing": () => setListingFeatured(id, false),
      "ship-order": () => changeOrderStatus(id, "shipped"),
      "deliver-order": () => changeOrderStatus(id, "delivered"),
      "cancel-order": () => changeOrderStatus(id, "cancel"),
      "refund-order": () => changeOrderStatus(id, "refund"),
      "approve-application": () => decideSellerApplication(id, "approved"),
      "reject-application": () => decideSellerApplication(id, "rejected"),
      "ban-user": () => setUserBanned(id, true),
      "unban-user": () => setUserBanned(id, false),
      "promote-seller": () => promoteUser(id, "seller"),
      "delete-review": () => deleteReview(id),
      "delete-category": () => deleteCategory(id),
      "remove-wishlist": () => removeFromWishlist(id),
    } satisfies Record<Mutation, () => Promise<{ success: boolean; message: string }>>
    const result = await actions[mutation]()
    toast.add({ type: result.success ? "success" : "error", title: result.success ? "Done" : "Action failed", description: result.message })
    setBusy(false)
    if (result.success) router.refresh()
  }
  return <button type="button" onClick={run} disabled={busy} className="rounded-lg border px-3 py-1.5 text-xs font-semibold hover:bg-muted disabled:opacity-50">{busy ? "Working…" : label ?? mutation.replaceAll("-", " ")}</button>
}

export function SellerApplicationForm() {
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    const form = new FormData(event.currentTarget)
    const documentUrls = String(form.get("documentUrls") || "").split("\n").map((url) => url.trim()).filter(Boolean)
    const result = await applyToBecomeSeller({ businessName: String(form.get("businessName")), businessDescription: String(form.get("businessDescription")), phone: String(form.get("phone") || ""), documentUrls })
    setMessage(result.message)
    toast.add({
      type: result.success ? "success" : "error",
      title: result.success ? "Application submitted" : "Could not submit the application",
      description: result.message,
    })
    setBusy(false)
    if (result.success) router.refresh()
  }
  return <form onSubmit={submit} className="grid max-w-2xl gap-4 rounded-2xl border bg-card p-5"><label className="grid gap-1 text-sm font-medium">Business name<input name="businessName" minLength={2} required className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium">Phone (optional)<input name="phone" className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium">What will you sell?<textarea name="businessDescription" required maxLength={1000} rows={4} className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium">Test document links (optional, one URL per line, up to 5)<textarea name="documentUrls" rows={3} placeholder="https://example.com/business-document.pdf" className="rounded-lg border bg-background px-3 py-2"/><span className="text-xs font-normal text-muted-foreground">Use test documents only. These links may be publicly accessible.</span></label>{message && <p role="status" className="text-sm">{message}</p>}<button disabled={busy} className="w-fit rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">{busy ? "Submitting…" : "Submit application"}</button></form>
}

export function ListingForm({ categories, listing }: { categories: string[]; listing?: Partial<ListingInput> & { _id?: string } }) {
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>(listing?.images ?? [])
  const [uploading, setUploading] = useState(false)
  async function upload(files: FileList | null) {
    if (!files?.length) return
    setUploading(true)
    setMessage("")
    const next: string[] = []
    for (const file of Array.from(files)) {
      const body = new FormData()
      body.set("image", file)
      const response = await fetch("/api/images", { method: "POST", body })
      const result = await response.json() as { url?: string; message?: string }
      if (response.ok && result.url) next.push(result.url)
      else setMessage(result.message ?? "Image upload failed")
    }
    setUploadedImages((current) => [...current, ...next].slice(0, 10))
    setUploading(false)
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    const form = new FormData(event.currentTarget)
    const manualImages = String(form.get("images")).split("\n").map((url) => url.trim()).filter(Boolean)
    const input: ListingInput = { title: String(form.get("title")), description: String(form.get("description")), price: Number(form.get("price")), condition: String(form.get("condition")), location: String(form.get("location")), category: String(form.get("category")), images: [...uploadedImages, ...manualImages].slice(0, 10) }
    const result = listing?._id ? await updateListing(listing._id, input) : await createListing(input)
    setMessage(result.message)
    toast.add({
      type: result.success ? "success" : "error",
      title: result.success
        ? listing?._id
          ? "Listing updated"
          : "Listing submitted for review"
        : "Could not save the listing",
      description: result.message,
    })
    setBusy(false)
    if (result.success) router.push("/dashboard/seller/listings")
  }
  return <form onSubmit={submit} className="grid gap-4 rounded-2xl border bg-card p-5 md:grid-cols-2"><label className="grid gap-1 text-sm font-medium">Title<input name="title" required minLength={3} defaultValue={listing?.title} className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium">Price (BDT)<input name="price" type="number" min="0" required defaultValue={listing?.price} className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium">Category<select name="category" required defaultValue={listing?.category} className="rounded-lg border bg-background px-3 py-2">{categories.map((category) => <option key={category}>{category}</option>)}</select></label><label className="grid gap-1 text-sm font-medium">Condition<select name="condition" required defaultValue={listing?.condition ?? "used"} className="rounded-lg border bg-background px-3 py-2">{["new", "like-new", "used", "refurbished"].map((condition) => <option key={condition}>{condition}</option>)}</select></label><label className="grid gap-1 text-sm font-medium">Location<input name="location" required defaultValue={listing?.location} className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium md:col-span-2">Description<textarea name="description" required rows={5} defaultValue={listing?.description} className="rounded-lg border bg-background px-3 py-2"/></label><label className="grid gap-1 text-sm font-medium md:col-span-2">Upload photos (JPG, PNG or WebP, up to 5 MB each)<input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={uploading || busy} onChange={(event) => void upload(event.target.files)} className="rounded-lg border bg-background px-3 py-2"/>{uploadedImages.length > 0 && <span className="text-xs text-muted-foreground">{uploadedImages.length} image(s) ready</span>}</label><label className="grid gap-1 text-sm font-medium md:col-span-2">Or add image URLs (one per line)<textarea name="images" rows={2} defaultValue={listing?._id ? "" : ""} className="rounded-lg border bg-background px-3 py-2"/></label>{message && <p role="status" className="text-sm md:col-span-2">{message}</p>}<button disabled={busy || uploading} className="w-fit rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">{uploading ? "Uploading…" : busy ? "Saving…" : listing?._id ? "Save changes" : "Create listing"}</button></form>
}

export function ReviewForm({ orderId }: { orderId: string }) {
  const router = useRouter()
  const [message, setMessage] = useState("")
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const result = await createReview({ orderId, rating: Number(form.get("rating")), comment: String(form.get("comment") ?? "") })
    setMessage(result.message)
    toast.add({
      type: result.success ? "success" : "error",
      title: result.success ? "Review posted" : "Could not post the review",
      description: result.message,
    })
    if (result.success) router.refresh()
  }
  return <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4"><h3 className="font-semibold">Write a review</h3><label className="grid gap-1 text-sm">Rating<select name="rating" className="rounded-lg border bg-background px-3 py-2">{[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}</select></label><textarea name="comment" maxLength={2000} placeholder="How was your experience?" className="rounded-lg border bg-background px-3 py-2"/>{message && <p className="text-sm">{message}</p>}<button className="w-fit rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Submit review</button></form>
}

export function CategoryEditForm({ category }: { category: { _id: string; name: string; description?: string } }) {
  const router = useRouter()
  const [message, setMessage] = useState("")
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const result = await updateCategory(category._id, { name: String(form.get("name")), description: String(form.get("description")) })
    setMessage(result.message)
    toast.add({ type: result.success ? "success" : "error", title: result.success ? "Category updated" : "Update failed", description: result.message })
    if (result.success) router.refresh()
  }
  return <form onSubmit={submit} className="flex flex-wrap gap-2"><input name="name" defaultValue={category.name} className="w-32 rounded-lg border bg-background px-2 py-1 text-xs"/><input name="description" defaultValue={category.description} className="min-w-32 flex-1 rounded-lg border bg-background px-2 py-1 text-xs"/><button className="rounded-lg border px-3 py-1 text-xs font-semibold">Save</button>{message && <span className="w-full text-xs">{message}</span>}</form>
}

export function PrintReceiptButton() {
  return <button type="button" onClick={() => window.print()} className="rounded-lg border px-3 py-2 text-sm font-semibold">Print receipt</button>
}

export function CategoryForm() {
  const router = useRouter()
  const [message, setMessage] = useState("")
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formElement = event.currentTarget
    const form = new FormData(formElement)
    const result = await createCategory({ name: String(form.get("name")), description: String(form.get("description")) })
    setMessage(result.message)
    toast.add({ type: result.success ? "success" : "error", title: result.success ? "Category created" : "Create failed", description: result.message })
    if (result.success) { formElement.reset(); router.refresh() }
  }
  return <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-[1fr_2fr_auto]"><input name="name" required minLength={2} placeholder="Category name" className="rounded-lg border bg-background px-3 py-2 text-sm"/><input name="description" placeholder="Short description" className="rounded-lg border bg-background px-3 py-2 text-sm"/><button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Add category</button>{message && <p className="text-xs sm:col-span-3">{message}</p>}</form>
}
