"use client"

import { useRouter } from "next/navigation"

export function AdminOverviewError({ message }: { message: string }) {
  const router = useRouter()
  return <section role="alert" className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6"><h1 className="text-xl font-semibold">Admin overview is unavailable</h1><p className="mt-2 text-sm text-muted-foreground">{message}</p><button type="button" onClick={() => router.refresh()} className="mt-4 rounded-lg border px-4 py-2 text-sm font-semibold">Try again</button></section>
}
