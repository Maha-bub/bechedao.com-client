import Link from "next/link"

export default function UnauthorizedPage() {
  return <main className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-16 text-center"><div><p className="text-sm font-semibold text-orange-600">Access unavailable</p><h1 className="mt-2 text-4xl font-bold">You can’t view this page</h1><p className="mt-3 text-muted-foreground">Sign in with an account that has access, or return to the marketplace.</p><Link href="/" className="mt-7 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Go home</Link></div></main>
}
