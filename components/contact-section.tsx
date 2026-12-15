"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle2, Mail, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/lib/site"

export const CONTACT_ENDPOINT = "https://query-api.nexsports.in/query"

const fieldClass =
  "h-12 rounded-lg border-input bg-card text-body text-card-foreground placeholder:text-muted-foreground focus-visible:border-foreground"

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      setIsSubmitted(true)
      setFormData({ name: "", email: "", phone: "", message: "" })
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (err) {
      setError("Something went wrong. Please try again later.")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      {/* Contrasting band */}
      <div className="bg-brand text-brand-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-body-sm font-semibold uppercase tracking-[0.08em]">For venue owners</p>
          <h2 id="contact-title" className="font-display mt-3 max-w-4xl text-5xl md:text-7xl">
            Start your free 30-day trial
          </h2>
          <p className="text-body-lg mt-5 max-w-2xl">
            No credit card required. Cancel any time. Tell us about your venue and we will get you set up, or ask us
            anything about pricing.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8">
          <ul className="space-y-3">
            {[
              "Full access to every feature for 30 days",
              "No credit card or payment needed to start",
              "Cancel any time, no obligation",
              "Hands-on onboarding from our team",
            ].map((b) => (
              <li key={b} className="text-body flex items-start gap-3">
                <CheckCircle2 size={20} aria-hidden className="mt-0.5 shrink-0" />
                {b}
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <a
              href={`mailto:${site.email}`}
              className="lift flex items-center gap-4 rounded-xl border border-border bg-card p-5"
            >
              <Mail size={20} aria-hidden />
              <span>
                <span className="text-body-sm block text-muted-foreground">Email us</span>
                <span className="text-body font-semibold break-all">{site.email}</span>
              </span>
            </a>
            <a href={site.phoneHref} className="lift flex items-center gap-4 rounded-xl border border-border bg-card p-5">
              <Phone size={20} aria-hidden />
              <span>
                <span className="text-body-sm block text-muted-foreground">Call us</span>
                <span className="text-body font-semibold">{site.phone}</span>
              </span>
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 md:p-10">
          {isSubmitted ? (
            <div role="status" className="py-12 text-center">
              <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-brand text-brand-ink">
                <CheckCircle2 size={32} aria-hidden />
              </span>
              <h3 className="font-display mt-6 text-4xl">Thank you</h3>
              <p className="text-body mt-2 text-muted-foreground">We will get back to you soon with your free trial details.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" aria-describedby={error ? "contact-error" : undefined}>
              {error && (
                <p id="contact-error" role="alert" className="text-body-sm font-medium text-destructive">
                  {error}
                </p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-body-sm block font-semibold">
                    Full name
                  </label>
                  <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required className={fieldClass} />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-body-sm block font-semibold">
                    Phone number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-body-sm block font-semibold">
                  Email address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className={fieldClass}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-body-sm block font-semibold">
                  About your venue, or your question
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Venue name, city, sports and number of courts"
                  rows={5}
                  required
                  className="text-body resize-none rounded-lg border-input bg-card text-card-foreground placeholder:text-muted-foreground focus-visible:border-foreground"
                />
              </div>

              <Button type="submit" size="lg" disabled={isLoading} className="h-13 w-full rounded-full text-body font-semibold">
                {isLoading ? "Sending…" : "Start free trial"}
                {!isLoading && <Send size={18} aria-hidden />}
              </Button>

              <p className="text-body-sm text-center text-muted-foreground">
                By submitting, you agree to our{" "}
                <Link href="/terms" className="link-underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="link-underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
