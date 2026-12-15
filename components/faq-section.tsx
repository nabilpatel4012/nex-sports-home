import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faqs } from "@/lib/site"

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
        <div className="reveal">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="font-display mt-3 text-5xl md:text-6xl">
            Good questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="reveal border-t border-border">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-body-lg py-5 font-semibold hover:no-underline [&>svg]:size-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-body pb-6 text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  )
}
