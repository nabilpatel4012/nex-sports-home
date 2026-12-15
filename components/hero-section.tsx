import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroCanvas } from "@/components/hero-canvas"
import { site } from "@/lib/site"

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-stage pt-16 text-stage-foreground"
    >
      {/* Floodlight wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_10%,rgb(212_245_60/0.10),transparent_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="eyebrow !text-stage-muted">Turf &amp; court booking · India</p>
          <h1 id="hero-title" className="font-display mt-4 text-[clamp(3.25rem,9vw,6.5rem)]">
            Book turfs and courts.
            <span className="mt-1 block text-brand">Play today.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-xl text-stage-muted">
            See live slots for cricket turfs, football grounds, badminton, pickleball and tennis courts near you.
            Pay, get a QR pass, and walk straight on.
          </p>
          <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="group h-14 rounded-full bg-stage-foreground px-8 text-body font-semibold text-stage hover:bg-stage-foreground/90 focus-visible:outline-brand"
            >
              <a href={site.appUrl}>
                Find a slot near you
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
            </Button>
            <Link
              href="/#contact"
              className="text-body-sm font-medium text-stage-foreground underline decoration-stage-muted underline-offset-4 hover:decoration-brand"
            >
              Run a venue? Start a free 30-day trial
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full [perspective:1400px]">
          <div className="absolute inset-0 rounded-2xl border border-stage-line bg-[#101a14] motion-safe:[transform:rotateX(18deg)_rotateZ(-4deg)] motion-safe:transition-transform motion-safe:duration-700 hover:[transform:none]">
            <HeroCanvas />
          </div>
          <div aria-hidden className="absolute -bottom-3 left-4 rounded-full bg-brand px-4 py-1.5 text-body-sm font-semibold text-brand-ink shadow-lg">
            7–8 PM · Turf A · Available
          </div>
        </div>
      </div>
    </section>
  )
}
