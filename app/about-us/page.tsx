import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About NexSports and Team NexPictora",
  description: "NexSports is built by Team NexPictora to make booking turfs and courts simple for players and venue owners across India.",
  alternates: { canonical: "/about-us" },
}

export default function AboutUsPage() {
  const teamValues = [
    {
      icon: Lightbulb,
      title: "Innovate",
      description:
        "We constantly push boundaries and explore new technologies to create cutting-edge solutions that transform how sports facilities are booked and managed.",
    },
    {
      icon: TrendingUp,
      title: "Elevate",
      description:
        "We elevate every experience by setting new standards of excellence, ensuring quality and reliability in everything we deliver to our users.",
    },
    {
      icon: Target,
      title: "Confide",
      description:
        "We build confidence through transparency, security, and trustworthiness. Your data and bookings are safe with us, always.",
    },
    {
      icon: Users,
      title: "Customer Centric",
      description:
        "Every decision we make is guided by our customers' needs. Your experience is at the heart of everything we build.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main id="main" className="pt-16">
        <section className="py-16 md:py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <p className="eyebrow mb-4">Our mission</p>
            <h1 className="font-display text-6xl md:text-8xl mb-8">
              Making it easier to play
            </h1>
            <p className="text-body-lg text-muted-foreground max-w-3xl mx-auto mb-12">
              NexSports is dedicated to simplifying how the world plays. We bridge the gap between passionate players and premium venues through seamless technology.
            </p>
          </div>
        </section>

        <section className="py-12 bg-card border-y border-border">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-border bg-white flex items-center justify-center p-8">
                  <Image
                    src="/images/nexpictora-logo.png"
                    alt="NexPictora Logo"
                    fill
                    className="object-contain p-8"
                  />
              </div>
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-4xl mb-4">Who We Are</h2>
                  <p className="text-body-lg text-muted-foreground">
                    We are a collective of innovators, engineers, and sports enthusiasts at <a href="https://nexpictora.com" className="link-underline font-semibold">NexPictora</a>. We noticed a disconnect in the sports booking ecosystem—inefficiency, lack of transparency, and missed opportunities.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-4xl mb-4">What We Do</h2>
                  <p className="text-body-lg text-muted-foreground">
                    We are passionate about transforming businesses with cutting-edge solutions that enhance profitability and establish a strong online presence.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Values Section */}
            <div>
               <h2 className="font-display text-5xl text-center mb-12">Our core values</h2>
               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {teamValues.map((value, index) => {
                   const Icon = value.icon
                   return (
                     <div
                       key={index}
                       className="lift bg-background rounded-xl p-8 border border-border"
                     >
                       <div className="w-12 h-12 bg-brand text-brand-ink rounded-full flex items-center justify-center mb-6">
                         <Icon size={22} aria-hidden />
                       </div>
                       <h3 className="text-body-lg font-semibold text-foreground mb-3">{value.title}</h3>
                       <p className="text-body text-muted-foreground">
                         {value.description}
                       </p>
                     </div>
                   )
                 })}
               </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4 max-w-4xl">
             <div className="bg-brand text-brand-ink rounded-xl p-8 md:p-12 text-center md:text-left md:flex items-center justify-between gap-8">
                <div className="space-y-4">
                    <h2 className="font-display text-5xl">Ready to play?</h2>
                    <p className="text-body-lg">Find a slot near you, or bring your venue on board.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-0 flex-shrink-0">
                    <Button asChild size="lg" className="h-12 rounded-full bg-brand-ink text-white hover:bg-brand-ink/90 px-8 text-body">
                        <a href="https://app.nexsports.in">Book a slot</a>
                    </Button>
                    <Link href="/#contact" className="text-body font-semibold underline underline-offset-4 self-center">
                        List your venue
                    </Link>
                </div>
             </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
