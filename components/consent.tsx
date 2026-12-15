"use client"

import { createContext, useCallback, useContext, useEffect, useId, useState, type ReactNode } from "react"
import Link from "next/link"
import { Analytics } from "@vercel/analytics/next"
import { Button } from "@/components/ui/button"

export const CONSENT_KEY = "nexsports-consent"
const CONSENT_VERSION = 1

export type ConsentState = {
  v: number
  necessary: true
  analytics: boolean
  updatedAt: string
}

type ConsentContextValue = {
  consent: ConsentState | null
  save: (analytics: boolean) => void
  openSettings: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>")
  return ctx
}

function readConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as ConsentState
    return parsed.v === CONSENT_VERSION ? parsed : null
  } catch {
    return null
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null>(null)
  const [ready, setReady] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    setBannerOpen(stored === null)
    setReady(true)
  }, [])

  const save = useCallback((analytics: boolean) => {
    const next: ConsentState = {
      v: CONSENT_VERSION,
      necessary: true,
      analytics,
      updatedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next))
    } catch {
      /* storage blocked: keep the choice for this visit only */
    }
    setConsent(next)
    setBannerOpen(false)
    setExpanded(false)
  }, [])

  const openSettings = useCallback(() => {
    setBannerOpen(true)
    setExpanded(true)
  }, [])

  return (
    <ConsentContext.Provider value={{ consent, save, openSettings }}>
      {children}
      {ready && bannerOpen && (
        <CookieBanner
          initialAnalytics={consent?.analytics ?? false}
          expanded={expanded}
          onExpand={() => setExpanded(true)}
          onSave={save}
        />
      )}
      {/* Analytics is only mounted after explicit consent. */}
      {consent?.analytics && <Analytics />}
    </ConsentContext.Provider>
  )
}

function CookieBanner({
  initialAnalytics,
  expanded,
  onExpand,
  onSave,
}: {
  initialAnalytics: boolean
  expanded: boolean
  onExpand: () => void
  onSave: (analytics: boolean) => void
}) {
  const [analytics, setAnalytics] = useState(initialAnalytics)
  const headingId = useId()
  const analyticsId = useId()

  return (
    <section
      role="region"
      aria-labelledby={headingId}
      data-testid="cookie-banner"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xl sm:left-4 sm:right-auto sm:mx-0"
    >
      <h2 id={headingId} className="text-body font-semibold">
        Cookies on NexSports
      </h2>
      <p className="text-body-sm mt-1 text-muted-foreground">
        We use necessary storage to run the site. With your permission we also use analytics to see which pages
        help people. See our{" "}
        <Link href="/privacy#cookies" className="link-underline">
          privacy policy
        </Link>
        .
      </p>

      {expanded && (
        <fieldset className="mt-4 space-y-3 border-t border-border pt-4">
          <legend className="sr-only">Choose cookie categories</legend>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              checked
              disabled
              id={`${analyticsId}-necessary`}
              className="mt-1 size-4 accent-[var(--foreground)]"
            />
            <label htmlFor={`${analyticsId}-necessary`} className="text-body-sm">
              <span className="font-semibold">Necessary</span>
              <span className="block text-muted-foreground">Remembers your cookie and theme choices. Always on.</span>
            </label>
          </div>
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id={analyticsId}
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 size-4 accent-[var(--foreground)]"
            />
            <label htmlFor={analyticsId} className="text-body-sm">
              <span className="font-semibold">Analytics</span>
              <span className="block text-muted-foreground">
                Vercel Web Analytics: anonymous page views, no cross-site tracking.
              </span>
            </label>
          </div>
        </fieldset>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {expanded ? (
          <Button size="sm" onClick={() => onSave(analytics)}>
            Save choices
          </Button>
        ) : (
          <Button size="sm" onClick={() => onSave(true)}>
            Accept all
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={() => onSave(false)}>
          Necessary only
        </Button>
        {!expanded && (
          <Button size="sm" variant="ghost" onClick={onExpand} aria-expanded={false}>
            Choose
          </Button>
        )}
      </div>
    </section>
  )
}

export function CookieSettingsButton({ className }: { className?: string }) {
  const { openSettings } = useConsent()
  return (
    <button type="button" onClick={openSettings} className={className}>
      Cookie settings
    </button>
  )
}
