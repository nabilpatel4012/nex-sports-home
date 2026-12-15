import { test, expect } from "@playwright/test"
import { pages, presetConsent } from "./helpers"

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]

for (const vp of viewports) {
  for (const scheme of ["light", "dark"] as const) {
    test.describe(`${vp.name} ${scheme}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height }, colorScheme: scheme, reducedMotion: "reduce" })

      for (const path of pages) {
        test(`${path} has no horizontal overflow`, async ({ page }) => {
          await presetConsent(page)
          await page.goto(path)
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
          expect(overflow).toBeLessThanOrEqual(0)
        })
      }

      test("homepage screenshot", async ({ page }) => {
        await presetConsent(page)
        await page.goto("/")
        await page.evaluate(() => document.fonts.ready)
        await expect(page).toHaveScreenshot(`home-${vp.name}-${scheme}.png`, { fullPage: true })
      })
    })
  }
}

test("scroll reveal finishes once a section is scrolled into view", async ({ page }) => {
  await presetConsent(page)
  await page.goto("/")
  const heading = page.locator("#faq .reveal").first()
  await heading.scrollIntoViewIfNeeded()
  await page.mouse.wheel(0, 300)
  await expect.poll(() => heading.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.95)
})
