/**
 * Testimonials are placeholders on purpose. Replace each with a real, attributed
 * quote the person has agreed to publish. Never invent quotes.
 */
const slots = [
  { role: "Player", hint: "A regular player: why they book through NexSports." },
  { role: "Venue owner", hint: "A partner venue owner: what changed for their staff." },
  { role: "Venue manager", hint: "A front-desk manager: what QR check-in replaced." },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="eyebrow reveal">Testimonials</p>
        <h2 id="testimonials-title" className="font-display reveal mt-3 text-5xl md:text-6xl">
          From the people who play
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {slots.map((s) => (
            <li
              key={s.role}
              data-placeholder
              className="reveal flex flex-col rounded-xl border-2 border-dashed border-input p-7"
            >
              <p className="eyebrow">Placeholder · {s.role}</p>
              <p className="text-body mt-3 flex-1 text-muted-foreground">
                [Quote to supply] {s.hint}
              </p>
              <p className="text-body-sm mt-6 font-semibold">[Name], [Venue or team], [City]</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
