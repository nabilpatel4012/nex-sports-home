"use client"

import type { LucideIcon } from "lucide-react"
import {
  Bell,
  CalendarClock,
  CreditCard,
  LayoutDashboard,
  QrCode,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Feature = { icon: LucideIcon; title: string; description: string }

const players: Feature[] = [
  { icon: CalendarClock, title: "Live slots", description: "See what is free right now and book the time that suits you." },
  { icon: CreditCard, title: "Secure payments", description: "Pay online with the method you already use." },
  { icon: QrCode, title: "QR check-in", description: "Every booking comes with a QR pass. Show it at the gate and play." },
  { icon: Bell, title: "Reminders", description: "Get a confirmation straight away and a reminder before your game." },
  { icon: LayoutDashboard, title: "All bookings in one place", description: "Change or cancel bookings from your dashboard." },
  { icon: Smartphone, title: "Made for your phone", description: "Book on the way to the ground. Works on any device." },
]

const owners: Feature[] = [
  { icon: CalendarClock, title: "No double bookings", description: "Slots update in real time and cancellations free up automatically." },
  { icon: QrCode, title: "Scan to verify", description: "Check players in with a scan instead of a paper register." },
  { icon: TrendingUp, title: "Revenue at a glance", description: "Track bookings, occupancy and earnings from one dashboard." },
  { icon: Bell, title: "Fewer no-shows", description: "Automatic reminders go out to players before every slot." },
  { icon: Users, title: "Multiple courts", description: "Run several turfs and courts, each with its own timings and prices." },
  { icon: ShieldCheck, title: "Your cancellation rules", description: "Set the policy players see before they pay." },
]

function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, description }) => (
        <li key={title} className="group bg-card p-7 transition-colors duration-300 hover:bg-muted">
          <span className="inline-flex size-11 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-brand-ink group-hover:bg-brand group-hover:text-brand-ink">
            <Icon size={20} aria-hidden />
          </span>
          <h3 className="text-body-lg mt-5 font-semibold">{title}</h3>
          <p className="text-body mt-2 text-muted-foreground">{description}</p>
        </li>
      ))}
    </ul>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Features</p>
            <h2 id="features-title" className="font-display mt-3 text-5xl md:text-6xl">
              Built for both sides of the net
            </h2>
          </div>
        </div>

        <Tabs defaultValue="players" className="mt-10 gap-8">
          <TabsList className="h-12 w-full rounded-full border border-border bg-transparent p-1 sm:w-fit">
            <TabsTrigger
              value="players"
              className="text-body-sm h-full rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground dark:text-foreground"
            >
              For players
            </TabsTrigger>
            <TabsTrigger
              value="owners"
              className="text-body-sm h-full rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground dark:text-foreground"
            >
              For venue owners
            </TabsTrigger>
          </TabsList>
          <TabsContent value="players">
            <FeatureGrid items={players} />
          </TabsContent>
          <TabsContent value="owners">
            <FeatureGrid items={owners} />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
