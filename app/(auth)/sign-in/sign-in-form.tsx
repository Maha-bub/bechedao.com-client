"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import * as React from "react"

import { GoogleIcon } from "@/app/components/google-icon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

type Notice = { title: string; description: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form: FormData): Notice | null {
  const email = String(form.get("email") ?? "").trim()
  if (!email) return { title: "Email", description: "Enter your email address." }
  if (!EMAIL_RE.test(email))
    return { title: "Email", description: "Enter a valid email address." }

  const password = String(form.get("password") ?? "")
  if (!password) return { title: "Password", description: "Enter your password." }

  return null
}

function serverMessage(code: string | undefined, fallback: string) {
  switch (code) {
    case "INVALID_EMAIL_OR_PASSWORD":
    case "INVALID_EMAIL":
    case "INVALID_PASSWORD":
      return "That email and password combination didn't work."
    case "EMAIL_NOT_VERIFIED":
      return "Verify your email first, then sign in."
    case "TOO_MANY_ATTEMPTS_TRY_AGAIN_LATER":
      return "Too many attempts. Wait a moment and try again."
    default:
      return fallback
  }
}

export function SignInForm() {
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
      const { error } = await authClient.signIn.email({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
        rememberMe: true,
      })

      if (error) {
        toast.add({
          type: "error",
          priority: "high",
          title: "Couldn't sign in",
          description: serverMessage(error.code, "Try again in a moment."),
        })
        return
      }

      toast.add({
        type: "success",
        title: "Signed in",
        description: "Welcome back.",
      })
      router.push("/dashboard")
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
      callbackURL: "/dashboard",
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
            autoComplete="current-password"
            placeholder="Password"
            className="h-11"
          />
        </div>

        <Button type="submit" className="mt-2 h-11 w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>

        <div className="text-center">
          <Link
            href="/forgot-password"
            className="text-sm font-medium text-orange-500 hover:underline"
          >
            Forgot your password?
          </Link>
        </div>
      </form>
    </div>
  )
}
