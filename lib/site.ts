/**
 * Single source of truth for site-wide facts. The homepage, metadata and
 * structured data (JSON-LD) all read from here so they cannot drift apart.
 */
export const site = {
  name: "NexSports",
  url: "https://nexsports.in",
  appUrl: "https://app.nexsports.in",
  publisher: { name: "NexPictora", url: "https://nexpictora.com" },
  email: "support@nexpictora.com",
  // NOTE: the privacy policy previously listed +91 75229 92713. Owner to confirm which number is current.
  phone: "+91 93564 85471",
  phoneHref: "tel:+919356485471",
  locale: "en_IN",
  title: "NexSports: Book Turf & Sports Courts Online",
  description:
    "Book cricket turfs, football grounds, badminton and pickleball courts online. Live slots, instant confirmation and QR check-in. Venues: free 30-day trial.",
} as const

export const sports = [
  "Box cricket",
  "Football turf",
  "Badminton",
  "Pickleball",
  "Tennis",
  "Cricket nets",
] as const

export type Faq = { q: string; a: string }

/** Answers only restate what the product already offers on this site. */
export const faqs: Faq[] = [
  {
    q: "How do I book a turf or court on NexSports?",
    a: "Open the NexSports app, pick your sport and venue, choose a free slot from the live calendar and pay. Your booking is confirmed straight away and you get a QR code to show at the venue.",
  },
  {
    q: "Which sports can I book?",
    a: "Venues on NexSports list box cricket and cricket turfs, football turfs, badminton, pickleball and tennis courts. What you can book depends on the venues near you.",
  },
  {
    q: "How does QR check-in work?",
    a: "Every booking creates a unique QR code. The venue scans it when you arrive, which confirms the slot is yours without phone calls or paper registers.",
  },
  {
    q: "Can I cancel or change a booking?",
    a: "Yes. You can manage your bookings from your dashboard. Each venue sets its own cancellation policy, which is shown before you pay.",
  },
  {
    q: "I own a venue. How do I start taking bookings?",
    a: "Send us your details using the form on this page. We will set up your courts, timings and pricing with you, and you can start with a free 30-day trial with no credit card required.",
  },
  {
    q: "Does NexSports stop double bookings?",
    a: "Yes. Slots update in real time, so once a slot is booked it disappears for everyone else. Cancellations free the slot automatically.",
  },
]
