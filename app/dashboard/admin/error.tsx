"use client"

import { useEffect } from "react"

export default function AdminDashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Admin dashboard failed to render", error)
  }, [error])
  return <main role="alert" className="mx-auto max-w-xl rounded-2xl border border-red-500/30 bg-red-500/5 p-6"><h1 className="text-xl font-semibold">Something went wrong</h1><p className="mt-2 text-sm text-muted-foreground">The admin dashboard could not be displayed. Try loading it again.</p><button type="button" onClick={reset} className="mt-4 rounded-lg border px-4 py-2 text-sm font-semibold">Try again</button></main>
}
