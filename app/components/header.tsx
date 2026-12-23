"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import { ChevronDown, Heart, Search, ShoppingBag } from "lucide-react"

import { Logo } from "@/app/components/logo"
import { Profile } from "@/app/components/profile"
import { cn } from "cn"

type NavItem = {
  href: string
  label: string
  menu?: boolean
  badge?: string
}

const NAV: NavItem[] = [
  { href: "/", label: "Home", menu: true },
  { href: "/shop", label: "Shop", menu: true },
  { href: "/collection", label: "Collection", menu: true },
  { href: "/blogs", label: "Blogs" },
  { href: "/pages", label: "Pages", menu: true },
  { href: "/deals", label: "Hot deals", badge: "HOT" },
  { href: "/dashboard", label: "Dashboard" },
]

const iconButtonClass =
  "relative flex size-9 items-center justify-center rounded-full text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"

function CountBadge({ count }: { count: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-orange-500 text-[10px] leading-none font-semibold text-white"
    >
      {count}
    </span>
  )
}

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

              {item.menu ? (
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 opacity-60"
                />
              ) : null}

              {item.badge ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-2 -right-6 rounded bg-red-500 px-1 py-px text-[10px] leading-none font-bold text-white"
                >
                  {item.badge}
                </span>
              ) : null}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function Actions() {
  return (
    <div className="flex items-center gap-1">
      <button type="button" aria-label="Search" className={iconButtonClass}>
        <Search className="size-5" strokeWidth={1.75} />
      </button>

      <Profile className="mx-0.5" />

      <button
        type="button"
        aria-label="Wishlist, 0 items"
        className={iconButtonClass}
      >
        <Heart className="size-5" strokeWidth={1.75} />
        <CountBadge count={0} />
      </button>

      <button
        type="button"
        aria-label="Cart, 0 items"
        className={iconButtonClass}
      >
        <ShoppingBag className="size-5" strokeWidth={1.75} />
        <CountBadge count={0} />
      </button>
    </div>
  )
}

export function Header() {
  const pathname = usePathname()
  const headerRef = React.useRef<HTMLElement>(null)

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

        <nav
          aria-label="Primary"
          className="order-3 -mx-4 w-full overflow-x-auto px-4 pb-1 lg:order-2 lg:mx-0 lg:w-auto lg:flex-1 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          <div className="flex justify-center">
            <NavLinks pathname={pathname} />
          </div>
        </nav>

        <div className="order-2 shrink-0 lg:order-3">
          <Actions />
        </div>
      </div>
    </header>
  )
}
