"use client"

import { useRouter } from "next/navigation"
import * as React from "react"

import { GoogleIcon } from "@/app/components/google-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

type Notice = { title: string; description: string }
type Role = "user" | "seller"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/

function validate(form: FormData): Notice | null {
  const firstName = String(form.get("firstName") ?? "").trim()
  if (!firstName) return { title: "First name", description: "Enter your first name." }

  const lastName = String(form.get("lastName") ?? "").trim()
  if (!lastName) return { title: "Last name", description: "Enter your last name." }

  const email = String(form.get("email") ?? "").trim()
  if (!email) return { title: "Email", description: "Enter your email address." }
  if (!EMAIL_RE.test(email))
    return { title: "Email", description: "Enter a valid email address." }

  const password = String(form.get("password") ?? "")
  if (!password) return { title: "Password", description: "Choose a password." }
  if (!PASSWORD_RE.test(password))
    return {
      title: "Password",
      description:
        "Use at least 6 characters with one uppercase and one lowercase letter.",
    }

  const role = String(form.get("role") ?? "")
  if (role !== "user" && role !== "seller")
    return { title: "Account type", description: "Choose how you'll use BecheDao." }

  return null
}

function serverMessage(code: string | undefined, fallback: string) {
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

export function SignUpForm() {
  const router = useRouter()
  const [pending, setPending] = React.useState(false)
  const [socialPending, setSocialPending] = React.useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const invalid = validate(form)
    if (invalid) {
      toast.add({ type: "error", priority: "high", ...invalid })
      return
    }

    setPending(true)
    try {
      const { error } = await authClient.signUp.email({
        name: `${String(form.get("firstName")).trim()} ${String(form.get("lastName")).trim()}`,
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
        role: String(form.get("role")) as Role,
      })

      if (error) {
        toast.add({
          type: "error",
          priority: "high",
          title: "Couldn't create account",
          description:
            serverMessage(error.code, "") ||
            error.message ||
            "Try again in a moment.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Account created",
        description: "Welcome to BecheDao.",
      })
      router.push("/")
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        priority: "high",
        title: "Something went wrong",
        description: "Check your connection and try again.",
      })
    } finally {
      setPending(false)
    }
  }

  async function onGoogle() {
    setSocialPending(true)
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    })

    if (error) {
      toast.add({
        type: "error",
        priority: "high",
        title: "Google sign-in failed",
        description: serverMessage(error.code, "Try again in a moment."),
      })
      setSocialPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full"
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

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="firstName" className="sr-only">
              First name
            </Label>
            <Input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="First Name"
              className="h-11"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="lastName" className="sr-only">
              Last name
            </Label>
            <Input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              placeholder="Last Name"
              className="h-11"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="sr-only">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            className="h-11"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password" className="sr-only">
            Password
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Password"
            className="h-11"
          />
        </div>

        <RadioGroup
          name="role"
          defaultValue="user"
          aria-label="Account type"
          className="flex flex-wrap items-center gap-4 pt-1"
        >
          <Label
            htmlFor="role-user"
            className="flex cursor-pointer items-center gap-2 text-sm font-normal"
          >
            <RadioGroupItem id="role-user" value="user" />
            I want to buy
          </Label>
          <Label
            htmlFor="role-seller"
            className="flex cursor-pointer items-center gap-2 text-sm font-normal"
          >
            <RadioGroupItem id="role-seller" value="seller" />
            I want to sell
          </Label>
        </RadioGroup>

        <Button
          type="submit"
          className="mt-2 h-11 w-full"
          disabled={pending}
        >
          {pending ? "Creating…" : "Create"}
        </Button>
      </form>
    </div>
  )
}
