"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Logo } from "@/app/components/logo"

export function SiteFooter() {
  const pathname = usePathname()

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null
  }

  return (
    <footer className="mt-20 border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-6 text-muted-foreground">
            A thoughtful marketplace to find pre-loved treasures and give good things a new home.
          </p>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              <a href="mailto:hello@bechedaw.com" className="hover:text-foreground">
                hello@bechedaw.com
              </a>
            </li>
            <li>
              <a href="tel:+8801700000000" className="hover:text-foreground">
                +880 1700-000000
              </a>
            </li>
            <li>House 12, Road 5, Dhanmondi, Dhaka 1205</li>
          </ul>
        </div>
        <div><h2 className="mb-3 font-semibold">Explore</h2><ul className="space-y-2 text-sm text-muted-foreground"><li><Link href="/browse">Browse listings</Link></li><li><Link href="/categories">Categories</Link></li><li><Link href="/become-seller">Become a seller</Link></li></ul></div>
        <div><h2 className="mb-3 font-semibold">Bechedaw.com</h2><ul className="space-y-2 text-sm text-muted-foreground"><li><Link href="/about">About us</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/terms">Terms</Link></li></ul></div>
        <div><h2 className="mb-3 font-semibold">Get updates</h2><p className="mb-3 text-sm text-muted-foreground">New finds and marketplace news, now and then.</p><form className="flex gap-2"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email" className="min-w-0 flex-1 rounded-lg border bg-background px-3 py-2 text-sm" /><button type="button" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Join</button></form><div className="mt-4 flex gap-3"><a href="https://x.com" aria-label="Bechedaw.com on X" className="grid size-9 place-items-center rounded-full border font-bold">𝕏</a><a href="https://facebook.com" aria-label="Bechedaw.com on Facebook" className="grid size-9 place-items-center rounded-full border text-sm font-bold">f</a><a href="https://instagram.com" aria-label="Bechedaw.com on Instagram" className="grid size-9 place-items-center rounded-full border text-xs font-bold">ig</a></div></div>
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Bechedaw.com. Made for a second life.</div>
    </footer>
  )
}
