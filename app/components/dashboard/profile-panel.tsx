"use client"

import { useRouter } from "next/navigation"
import * as React from "react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { updateMyProfile } from "@/lib/api/api"
import { ProfileAvatar } from "@/app/components/profile-avatar"
import { BadgeCheck, Trash2 } from "lucide-react"

type ProfileUser = {
  name: string
  image: string
  email: string
  roleLabel: string
  memberSince: string
  emailVerified: boolean
  phone: string
  address: string
}

function deleteErrorMessage(code: string | undefined, fallback: string) {
  switch (code) {
    case "INVALID_PASSWORD":
      return "That password is incorrect."
    case "SESSION_EXPIRED":
      return "Your session is no longer fresh. Sign out, sign back in, then delete your account."
    case "CREDENTIAL_ACCOUNT_NOT_FOUND":
      return "This account doesn't use a password — clear the password field and try again."
    case "USER_NOT_FOUND":
      return "This account no longer exists."
    default:
      return fallback
  }
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{children}</span>
    </div>
  )
}

/** Session user details + edit name + delete account (dashboard/profile). */
export function ProfilePanel({ user }: { user: ProfileUser }) {
  const router = useRouter()

  const [name, setName] = React.useState(user.name)
  const [image, setImage] = React.useState(user.image)
  const [phone, setPhone] = React.useState(user.phone)
  const [address, setAddress] = React.useState(user.address)
  const [saving, setSaving] = React.useState(false)

  const [open, setOpen] = React.useState(false)
  // null = still checking which sign-in method this account uses.
  const [hasPassword, setHasPassword] = React.useState<boolean | null>(null)
  const [password, setPassword] = React.useState("")
  const [deleting, setDeleting] = React.useState(false)

  async function onSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = name.trim()

    if (!trimmed) {
      toast.add({
        type: "error",
        priority: "high",
        title: "Display name",
        description: "Enter a name.",
      })
      return
    }
    const nextImage = image.trim()
    if (trimmed === user.name && nextImage === user.image && phone === user.phone && address === user.address) return

    setSaving(true)
    const [{ error }, profileResult] = await Promise.all([
      trimmed === user.name && nextImage === user.image
        ? Promise.resolve({ error: null })
        : authClient.updateUser({
            ...(trimmed !== user.name ? { name: trimmed } : {}),
            ...(nextImage !== user.image ? { image: nextImage || null } : {}),
          }),
      updateMyProfile({ phone, address }),
    ])
    setSaving(false)

    if (error || !profileResult.success) {
      toast.add({
        type: "error",
        priority: "high",
        title: "Couldn't update profile",
        description: error?.message || profileResult.message || "Try again in a moment.",
      })
      return
    }

    toast.add({
      type: "success",
      title: "Profile updated",
      description: "Your changes have been saved.",
    })
    router.refresh()
  }

  async function onDialogChange(next: boolean) {
    setOpen(next)

    if (!next) {
      setPassword("")
      setDeleting(false)
      return
    }

    if (hasPassword === null) {
      const { data, error } = await authClient.listAccounts()
      if (!error && Array.isArray(data)) {
        setHasPassword(
          data.some((account) => account.providerId === "credential")
        )
      } else {
        // Can't tell — ask for a password to be safe.
        setHasPassword(true)
      }
    }
  }

  async function onDelete() {
    setDeleting(true)

    const { error } = await authClient.deleteUser({
      ...(hasPassword && password ? { password } : {}),
      fetchOptions: { method: "POST" },
    })

    if (error) {
      toast.add({
        type: "error",
        priority: "high",
        title: "Couldn't delete account",
        description: deleteErrorMessage(
          error.code,
          error.message || "Try again in a moment."
        ),
      })
      setDeleting(false)
      return
    }

    toast.add({
      type: "success",
      title: "Account deleted",
      description: "Your account has been permanently removed.",
    })
    setOpen(false)
    router.push("/")
    router.refresh()
  }

  const profileUnchanged = name.trim() === user.name && image.trim() === user.image && phone === user.phone && address === user.address

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-muted-foreground">
          Your account details and settings.
        </p>
      </div>

      {/* session user details */}
      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
          <CardDescription>
            Information tied to your Bechedaw.com account.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Detail label="Profile image">
            <ProfileAvatar image={user.image} name={user.name} email={user.email} className="size-14 text-base" />
          </Detail>
          <Detail label="Name">{user.name || "—"}</Detail>

          <Detail label="Email">
            <span className="flex flex-wrap items-center gap-1.5">
              <span className="break-all">{user.email}</span>
              {user.emailVerified ? (
                <span className="inline-flex items-center gap-1 rounded bg-green-500/10 px-1.5 py-0.5 text-[10px] font-medium text-green-600 dark:text-green-400">
                  <BadgeCheck aria-hidden="true" className="size-3" />
                  Verified
                </span>
              ) : (
                <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400">
                  Unverified
                </span>
              )}
            </span>
          </Detail>

          <Detail label="Role">
            <span className="rounded bg-orange-500/10 px-1.5 py-0.5 text-xs font-medium text-orange-600 dark:text-orange-400">
              {user.roleLabel}
            </span>
          </Detail>

          <Detail label="Member since">{user.memberSince}</Detail>
        </CardContent>
      </Card>

      {/* edit */}
      <Card>
        <CardHeader>
          <CardTitle>Edit profile</CardTitle>
          <CardDescription>Update your display name, profile image, and contact details.</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={onSave}
            className="flex flex-col gap-4 sm:flex-row sm:items-end"
          >
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor="profile-name">Display name</Label>
              <Input
                id="profile-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-11"
                maxLength={50}
                autoComplete="name"
                disabled={saving}
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <Label htmlFor="profile-image">Profile image URL</Label>
              <div className="flex items-center gap-2">
                <ProfileAvatar image={image} name={name} email={user.email} className="size-10 text-xs" />
                <Input
                  id="profile-image"
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  placeholder="https://example.com/photo.jpg"
                  value={image}
                  onChange={(event) => setImage(event.target.value)}
                  className="h-11 min-w-0"
                  disabled={saving}
                />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor="profile-phone">Phone</Label>
              <Input id="profile-phone" value={phone} onChange={(event) => setPhone(event.target.value)} maxLength={20} disabled={saving} />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <Label htmlFor="profile-address">Address</Label>
              <Input id="profile-address" value={address} onChange={(event) => setAddress(event.target.value)} maxLength={300} disabled={saving} />
            </div>
            <Button
              type="submit"
              className="h-11 sm:w-36"
              disabled={saving || profileUnchanged}
            >
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* danger zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Delete account</CardTitle>
          <CardDescription>
            Permanently remove your account and everything tied to it. This
            can&apos;t be undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            type="button"
            variant="outline"
            className="border-destructive/40 text-destructive hover:bg-destructive/10 dark:hover:bg-destructive/20"
            onClick={() => onDialogChange(true)}
          >
            <Trash2 aria-hidden="true" />
            Delete account
          </Button>
        </CardContent>
      </Card>

      <AlertDialog open={open} onOpenChange={onDialogChange}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your account?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes your account, your listings and your
              order history. This action can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {hasPassword !== false && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="delete-password">Confirm with your password</Label>
              <Input
                id="delete-password"
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={deleting}
              />
              <p className="text-xs text-muted-foreground">
                {hasPassword === null
                  ? "Checking how you sign in…"
                  : "Leave empty only if you sign in with Google."}
              </p>
            </div>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              onClick={onDelete}
              disabled={deleting || (hasPassword === true && !password)}
            >
              {deleting ? "Deleting…" : "Delete my account"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
