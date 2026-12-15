const steps = [
  { title: "Tell us about your venue", body: "Share your courts, sports, opening hours and prices using the form below." },
  { title: "We set it up with you", body: "We build your listing and calendar and walk your staff through check-in." },
  { title: "Go live", body: "Players can find you and book live slots. Payments land with each booking." },
  { title: "Scan, play, review", body: "Scan QR passes at the gate and watch bookings and revenue on your dashboard." },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-stage text-stage-foreground">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="eyebrow reveal !text-stage-muted">How we work with venues</p>
        <h2 id="how-title" className="font-display reveal mt-3 max-w-3xl text-5xl md:text-6xl">
          From first call to first booking
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-stage-line bg-stage-line md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal bg-stage p-7">
              <span className="font-display block text-6xl text-brand" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-body-lg mt-4 font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="text-body mt-2 text-stage-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
