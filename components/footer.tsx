import Link from "next/link"
import { CookieSettingsButton } from "@/components/consent"
import { Logo } from "@/components/navigation"
import { site } from "@/lib/site"

const linkClass = "text-body-sm text-muted-foreground transition-colors hover:text-foreground"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="text-body-sm mt-4 max-w-xs text-muted-foreground">
              Book turfs and courts online. Built by Team{" "}
              <a href={`${site.publisher.url}?redirectFrom=NexSports`} target="_blank" rel="noopener noreferrer" className="link-underline">
                NexPictora
              </a>
              .
            </p>
          </div>

          <nav aria-label="Product">
            <h2 className="text-body-sm font-semibold">Product</h2>
            <ul className="mt-4 space-y-3">
              <li><a href={site.appUrl} className={linkClass}>Book a slot</a></li>
              <li><Link href="/#features" className={linkClass}>Features</Link></li>
              <li><Link href="/#faq" className={linkClass}>FAQ</Link></li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="text-body-sm font-semibold">Company</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/about-us" className={linkClass}>About us</Link></li>
              <li><Link href="/#contact" className={linkClass}>For venues and pricing</Link></li>
              <li><a href={`mailto:${site.email}`} className={linkClass}>Contact</a></li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="text-body-sm font-semibold">Legal</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/privacy" className={linkClass}>Privacy policy</Link></li>
              <li><Link href="/terms" className={linkClass}>Terms of service</Link></li>
              <li><CookieSettingsButton className={`${linkClass} text-left`} /></li>
            </ul>
          </nav>
        </div>

        <p className="text-body-sm mt-12 border-t border-border pt-8 text-muted-foreground">
          © {currentYear} NexSports by Team NexPictora. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
