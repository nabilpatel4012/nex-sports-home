import { ArrowUpRight } from "lucide-react"
import { ImagePlaceholder } from "@/components/image-placeholder"
import { site } from "@/lib/site"

const products = [
  {
    name: "NexSports app",
    audience: "For players",
    body: "Search venues, pick a slot, pay and get your QR pass.",
    image: "Booking app screen showing venue list and slot picker",
    href: site.appUrl,
    cta: "Open the app",
  },
  {
    name: "Venue dashboard",
    audience: "For venue owners",
    body: "Calendar, bookings, payments and revenue for every court you run.",
    image: "Venue dashboard showing the day's booking calendar",
    href: "/#contact",
    cta: "Ask for a demo",
  },
]

/** Proof: the real products. Case study slot left as a clearly marked placeholder. */
export function ProofSection() {
  return (
    <section id="products" aria-labelledby="products-title" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="eyebrow reveal">The products</p>
        <h2 id="products-title" className="font-display reveal mt-3 text-5xl md:text-6xl">
          See it working
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.name} className="reveal lift flex flex-col rounded-xl border border-border bg-card p-5">
              <ImagePlaceholder what={p.image} size="1600 × 1000 px screenshot (PNG or WebP)" />
              <p className="eyebrow mt-6">{p.audience}</p>
              <h3 className="text-body-lg mt-1 font-semibold">{p.name}</h3>
              <p className="text-body mt-2 flex-1 text-muted-foreground">{p.body}</p>
              <a href={p.href} className="link-underline text-body mt-5 inline-flex items-center gap-1 font-semibold">
                {p.cta}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </article>
          ))}
        </div>

        <article className="reveal mt-6 grid items-center gap-6 rounded-xl border border-dashed border-input p-6 md:grid-cols-[1fr_1.4fr]">
          <ImagePlaceholder what="Photo of a partner venue (turf or court)" size="1200 × 900 px photo" ratio="4/3" />
          <div>
            <p className="eyebrow">Case study: to be added</p>
            <h3 className="text-body-lg mt-1 font-semibold">[Partner venue name, city]</h3>
            <p className="text-body mt-2 text-muted-foreground">
              Placeholder. Replace with a short, verified story from a partner venue: what they used before, what
              changed after moving to NexSports, and one measured result they have agreed to publish.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
