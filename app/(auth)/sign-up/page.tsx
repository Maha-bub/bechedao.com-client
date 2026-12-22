"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { GoogleIcon } from "@/app/components/google-icon"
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"
import { cn } from "cn"

type Role = "buyer" | "seller"

const ROLES: { value: Role; label: string; description: string }[] = [
  {
    value: "buyer",
    label: "Buyer",
    description: "Find and purchase new and pre-owned items.",
  },
  {
    value: "seller",
    label: "Seller",
    description: "List your items and sell to the community.",
  },
]

type FieldErrors = Partial<Record<"name" | "email" | "password" | "confirm" | "role", string>>

function validate(form: FormData): FieldErrors {
  const errors: FieldErrors = {}

  const name = String(form.get("name") ?? "").trim()
  const email = String(form.get("email") ?? "").trim()
  const password = String(form.get("password") ?? "")
  const confirm = String(form.get("confirm") ?? "")
  const role = String(form.get("role") ?? "")

  if (!name) errors.name = "Enter your name."
  if (!email) errors.email = "Enter your email address."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address."
  if (!password) errors.password = "Choose a password."
  else if (password.length < 8) errors.password = "Use at least 8 characters."
  if (!confirm) errors.confirm = "Repeat your password."
  else if (confirm !== password) errors.confirm = "Passwords do not match."
  if (role !== "buyer" && role !== "seller") errors.role = "Choose how you'll use BecheDao."

  return errors
}

function friendlyError(code: string | undefined, fallback: string) {
  switch (code) {
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists. Try signing in instead."
    case "INVALID_EMAIL":
      return "That email address isn't valid."
    case "INVALID_PASSWORD":
      return "That password isn't accepted. Try a longer one."
    case "SIGNUP_DISABLED":
      return "Creating accounts is currently disabled."
    default:
      return fallback
  }
}

export default function SignUpPage() {
  const router = useRouter()
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [formError, setFormError] = React.useState<string | null>(null)
  const [pending, setPending] = React.useState(false)
  const [socialPending, setSocialPending] = React.useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const form = new FormData(event.currentTarget)
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setPending(true)
    try {
      const { error } = await authClient.signUp.email({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
        role: String(form.get("role")) as Role,
      })

      if (error) {
        setFormError(friendlyError(error.code, "Couldn't create your account. Try again."))
        return
      }

      router.push("/")
      router.refresh()
    } catch {
      setFormError("Something went wrong. Check your connection and try again.")
    } finally {
      setPending(false)
    }
  }

  async function onGoogle() {
    setFormError(null)
    setSocialPending(true)
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    })
    if (error) {
      setFormError(friendlyError(error.code, "Google sign-in failed. Try again."))
      setSocialPending(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Create your account</CardTitle>
        <CardDescription>
          Buy and sell new and pre-owned things with BecheDao.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onGoogle}
          disabled={socialPending || pending}
        >
          <GoogleIcon className="size-4" />
          {socialPending ? "Redirecting to Google…" : "Continue with Google"}
        </Button>

        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">or</span>
          <Separator className="flex-1" />
        </div>

        {formError ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
          >
            {formError}
          </p>
        ) : null}

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Alex Rahman"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name ? (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email ? (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "password-error" : undefined}
              />
              {errors.password ? (
                <p id="password-error" className="text-xs text-destructive">
                  {errors.password}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="confirm">Confirm password</Label>
              <Input
                id="confirm"
                name="confirm"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat it"
                aria-invalid={Boolean(errors.confirm)}
                aria-describedby={errors.confirm ? "confirm-error" : undefined}
              />
              {errors.confirm ? (
                <p id="confirm-error" className="text-xs text-destructive">
                  {errors.confirm}
                </p>
              ) : null}
            </div>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm leading-none font-medium">
              I want to
            </legend>

            <RadioGroup
              name="role"
              defaultValue="buyer"
              aria-describedby={errors.role ? "role-error" : undefined}
              className="gap-2"
            >
              {ROLES.map((role) => (
                <Label
                  key={role.value}
                  htmlFor={`role-${role.value}`}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-muted/50",
                    "has-data-[slot=radio-group-item]:[&:has(:checked)]:border-primary has-data-[slot=radio-group-item]:[&:has(:checked)]:bg-primary/5"
                  )}
                >
                  <RadioGroupItem
                    id={`role-${role.value}`}
                    value={role.value}
                    className="mt-0.5"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm leading-none font-medium">
                      {role.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {role.description}
                    </span>
                  </span>
                </Label>
              ))}
            </RadioGroup>

            {errors.role ? (
              <p id="role-error" className="text-xs text-destructive">
                {errors.role}
              </p>
            ) : null}
          </fieldset>

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}
