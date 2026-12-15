import type { Page } from "@playwright/test"

export const pages = ["/", "/about-us", "/privacy", "/terms"]
export const ANALYTICS = /_vercel\/insights|va\.vercel-scripts\.com/

/** Pre-set a consent choice so the banner does not cover content. */
export async function presetConsent(page: Page, analytics = false) {
  await page.addInitScript((a) => {
    localStorage.setItem("nexsports-consent", JSON.stringify({ v: 1, necessary: true, analytics: a, updatedAt: "2026-01-01" }))
  }, analytics)
}
