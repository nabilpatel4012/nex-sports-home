"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { site } from "@/lib/site"

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about-us", label: "About" },
  { href: "/#contact", label: "For venues" },
]

export function Logo() {
  return (
    <span className="font-display text-[1.75rem] leading-none tracking-wide">
      Nex<span className="rounded-sm bg-brand px-1 text-brand-ink">Sports</span>
    </span>
  )
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-stage-foreground transition-colors duration-300 ${
        isScrolled || open ? "border-b border-stage-line bg-stage/95 backdrop-blur-lg" : "bg-stage"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="NexSports home" className="rounded-sm">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-body-sm font-medium text-stage-muted transition-colors hover:text-stage-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle className="border-stage-line hover:border-stage-foreground" />
          <Button asChild className="hidden h-10 rounded-full bg-stage-foreground px-5 text-stage hover:bg-brand hover:text-brand-ink md:inline-flex">
            <a href={site.appUrl}>Book a slot</a>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-stage-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-stage-line bg-stage px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-body-lg block border-b border-stage-line py-3 font-medium"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild className="mt-5 h-12 w-full rounded-full bg-stage-foreground text-stage hover:bg-brand hover:text-brand-ink">
            <a href={site.appUrl}>Book a slot</a>
          </Button>
        </div>
      )}
    </header>
  )
}
