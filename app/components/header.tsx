"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import { Menu, Search } from "lucide-react"

import { Logo } from "@/app/components/logo"
import { Profile } from "@/app/components/profile"
import { cn } from "cn"

type NavItem = {
  href: string
  label: string
}

const NAV: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

const iconButtonClass =
  "relative flex size-9 items-center justify-center rounded-full text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

function NavLinks({ pathname }: { pathname: string }) {
  return (
    <ul className="flex items-center gap-5 whitespace-nowrap">
      {NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative inline-flex items-center gap-1 rounded-lg py-1.5 text-sm outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                active ? "font-semibold text-foreground" : "text-foreground/80 hover:text-foreground"
              )}
            >
              {item.label}

            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function SearchForm() {
  return (
    <form action="/browse" role="search" className="flex items-center gap-1">
      <input
        type="search"
        name="search"
        aria-label="Search listings"
        placeholder="Search…"
        className="hidden h-9 w-44 rounded-full border bg-muted/40 px-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 md:block"
      />
      <button type="submit" aria-label="Search listings" className={iconButtonClass}>
        <Search className="size-5" strokeWidth={1.75} />
      </button>
    </form>
  )
}

function Actions() {
  return (
    <div className="flex items-center gap-1">
      <SearchForm />

      <Profile className="mx-0.5" />

      <Link href="/dashboard" aria-label="Open dashboard" className={iconButtonClass}>
        <Menu className="size-5" strokeWidth={1.75} />
      </Link>
    </div>
  )
}

export function Header() {
  const pathname = usePathname()
  const headerRef = React.useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = React.useState(false)

  // Publish the live header height so fixed/sticky UI below it (the
  // dashboard sidebar and top bar) can align itself to the header.
  React.useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const update = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${el.offsetHeight}px`
      )
    }
    update()

    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b bg-background"
    >
      {/* 1: logo/name — 2: navigation — 3: actions */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label="BecheDao home"
          className="shrink-0 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo />
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="order-2 inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <nav
          aria-label="Primary"
          className={`${menuOpen ? "block" : "hidden"} order-4 w-full border-t pt-3 lg:order-2 lg:block lg:w-auto lg:flex-1 lg:border-0 lg:pt-0`}
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex justify-center overflow-x-auto">
            <div className="flex flex-col items-center gap-1 lg:flex-row lg:gap-5">
              <NavLinks pathname={pathname} />
            </div>
          </div>
        </nav>

        <div className="order-2 shrink-0 lg:order-3">
          <Actions />
        </div>
      </div>
    </header>
  )
}
