import Link from "next/link"

export default function NotFound() {
  return <main className="grid min-h-[60vh] place-items-center px-4 py-16 text-center"><div><p className="text-sm font-semibold text-orange-600">404</p><h1 className="mt-2 text-4xl font-bold">We couldn’t find that page</h1><p className="mt-3 text-muted-foreground">It may have moved, or the link may be out of date.</p><Link href="/" className="mt-7 inline-block rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Back to home</Link></div></main>
}
