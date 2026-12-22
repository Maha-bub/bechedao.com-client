import Link from "next/link"
import { User } from "lucide-react"

import { SignUpForm } from "./sign-up-form"
import { TermsNote } from "@/app/components/terms-note"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

// Server component: the static shell only. Interactivity lives in SignUpForm.
export default function SignUpPage() {
  return (
    <div className="mx-auto grid w-full max-w-4xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <Card className="[--card-spacing:--spacing(8)] py-10">
        <div aria-hidden="true" className="flex justify-center">
          <span className="flex size-14 items-center justify-center rounded-full border border-orange-500/30 bg-orange-50 text-orange-500 dark:bg-orange-500/10">
            <User className="size-6" strokeWidth={1.75} />
          </span>
        </div>

        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold">Create Account</CardTitle>
          <CardDescription>Please register below account detail</CardDescription>
        </CardHeader>

        <CardContent>
          <SignUpForm />
        </CardContent>
      </Card>

      <div className="flex flex-col justify-center gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-lg font-bold">Already an account holder?</h2>
          <Link
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center rounded-md bg-orange-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Log in
          </Link>
        </div>

        <TermsNote />
      </div>
    </div>
  )
}
