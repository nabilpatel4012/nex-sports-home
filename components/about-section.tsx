import { sports } from "@/lib/site"

/** "What we do": one plain statement plus the sports we cover. */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr] md:py-28">
        <div className="reveal">
          <p className="eyebrow">What we do</p>
          <h2 id="about-title" className="font-display mt-3 text-5xl md:text-6xl">
            One place to book the game
          </h2>
        </div>
        <div className="reveal space-y-6">
          <p className="text-body-lg">
            NexSports connects players with sports venues. Players find a free slot and book it in a few taps. Venue
            owners get a live calendar, payments and QR check-in, without phone calls, paper registers or double
            bookings.
          </p>
          <ul aria-label="Sports you can book" className="flex flex-wrap gap-2">
            {sports.map((s) => (
              <li key={s} className="text-body-sm rounded-full border border-border px-4 py-2 font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
