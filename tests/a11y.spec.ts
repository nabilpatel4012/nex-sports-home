import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"
import { pages } from "./helpers"

for (const scheme of ["light", "dark"] as const) {
  test.describe(`accessibility (${scheme})`, () => {
    test.use({ colorScheme: scheme, reducedMotion: "reduce" })

    for (const path of pages) {
      test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
        await page.goto(path)
        await expect(page.locator("html")).toHaveClass(new RegExp(scheme))
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze()
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([])
      })
    }

    test("cookie banner and open FAQ have no violations", async ({ page }) => {
      await page.goto("/")
      await expect(page.getByTestId("cookie-banner")).toBeVisible()
      await page.getByRole("button", { name: "Choose" }).click()
      await page.getByRole("button", { name: "How does QR check-in work?" }).click()
      await page.getByRole("tab", { name: "For venue owners" }).click()
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()
      expect(results.violations.map((v) => v.id)).toEqual([])
    })
  })
}
