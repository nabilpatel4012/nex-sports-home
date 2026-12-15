import { test, expect } from "@playwright/test"
import { ANALYTICS, presetConsent } from "./helpers"

test.describe("cookie consent", () => {
  test("loads no analytics before consent, and none with necessary only", async ({ page }) => {
    const hits: string[] = []
    page.on("request", (r) => ANALYTICS.test(r.url()) && hits.push(r.url()))
    await page.goto("/")
    const banner = page.getByTestId("cookie-banner")
    await expect(banner).toBeVisible()
    // Non-modal: the page behind stays usable.
    await expect(page.getByRole("dialog")).toHaveCount(0)
    await page.waitForTimeout(500)
    expect(hits).toEqual([])

    await banner.getByRole("button", { name: "Necessary only" }).click()
    await expect(banner).toBeHidden()
    await page.reload()
    await expect(page.getByTestId("cookie-banner")).toBeHidden()
    await page.waitForTimeout(500)
    expect(hits).toEqual([])
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("nexsports-consent")!))
    expect(stored).toMatchObject({ necessary: true, analytics: false })
  })

  test("accept all loads analytics", async ({ page }) => {
    await page.goto("/")
    const req = page.waitForRequest(ANALYTICS)
    await page.getByRole("button", { name: "Accept all" }).click()
    await req
  })

  test("choose by category, then change it from the footer link", async ({ page }) => {
    await page.goto("/")
    const banner = page.getByTestId("cookie-banner")
    await banner.getByRole("button", { name: "Choose" }).click()
    await expect(banner.getByLabel(/Necessary/)).toBeDisabled()
    await expect(banner.getByLabel(/Analytics/)).not.toBeChecked()
    await banner.getByLabel(/Analytics/).check()
    const req = page.waitForRequest(ANALYTICS)
    await banner.getByRole("button", { name: "Save choices" }).click()
    await req
    await expect(banner).toBeHidden()

    await page.getByRole("contentinfo").getByRole("button", { name: "Cookie settings" }).click()
    await expect(banner).toBeVisible()
    await expect(banner.getByLabel(/Analytics/)).toBeChecked()
    await banner.getByLabel(/Analytics/).uncheck()
    await banner.getByRole("button", { name: "Save choices" }).click()
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("nexsports-consent")!))
    expect(stored.analytics).toBe(false)
  })
})

test.describe("homepage", () => {
  test.beforeEach(async ({ page }) => presetConsent(page))

  test("has one h1 and one main action in the hero", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("h1")).toHaveCount(1)
    const hero = page.locator("#home")
    await expect(hero.getByRole("link", { name: "Find a slot near you" })).toHaveAttribute("href", "https://app.nexsports.in")
    await expect(hero.locator("a[data-slot=button]")).toHaveCount(1)
  })

  test("feature tabs switch panels", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("tabpanel")).toContainText("Live slots")
    await page.getByRole("tab", { name: "For venue owners" }).click()
    await expect(page.getByRole("tab", { name: "For venue owners" })).toHaveAttribute("aria-selected", "true")
    await expect(page.getByRole("tabpanel")).toContainText("No double bookings")
    await page.getByRole("tab", { name: "For venue owners" }).press("ArrowLeft")
    await expect(page.getByRole("tab", { name: "For players" })).toHaveAttribute("aria-selected", "true")
  })

  test("FAQ expands", async ({ page }) => {
    await page.goto("/")
    const trigger = page.getByRole("button", { name: "Can I cancel or change a booking?" })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await trigger.click()
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(page.getByText("Each venue sets its own cancellation policy")).toBeVisible()
  })

  test("theme toggle switches and persists", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" })
    await page.goto("/")
    await page.getByRole("button", { name: "Switch to dark theme" }).click()
    await expect(page.locator("html")).toHaveClass(/dark/)
    await page.reload()
    await expect(page.locator("html")).toHaveClass(/dark/)
  })

  test("hero canvas animates, pauses off screen", async ({ page }) => {
    await page.goto("/")
    const canvas = page.getByTestId("hero-canvas")
    await expect(canvas).toHaveAttribute("data-running", "true")
    await page.locator("#faq").scrollIntoViewIfNeeded()
    await expect(canvas).toHaveAttribute("data-running", "false")
  })

  test("contact form posts to the existing API and confirms", async ({ page }) => {
    let body: unknown
    await page.route("https://query-api.nexsports.in/query", async (route) => {
      body = route.request().postDataJSON()
      await route.fulfill({ status: 200, body: "{}" })
    })
    await page.goto("/#contact")
    await page.getByLabel("Full name").fill("Test Venue")
    await page.getByLabel("Phone number").fill("9000000000")
    await page.getByLabel("Email address").fill("test@example.com")
    await page.getByLabel("About your venue, or your question").fill("Two turfs in Pune")
    await page.getByRole("button", { name: "Start free trial" }).click()
    await expect(page.getByRole("status")).toContainText("Thank you")
    expect(body).toEqual({ name: "Test Venue", email: "test@example.com", phone: "9000000000", message: "Two turfs in Pune" })
  })

  test("contact form shows an error when the API fails", async ({ page }) => {
    await page.route("https://query-api.nexsports.in/query", (r) => r.fulfill({ status: 500 }))
    await page.goto("/#contact")
    await page.getByLabel("Full name").fill("A")
    await page.getByLabel("Phone number").fill("9000000000")
    await page.getByLabel("Email address").fill("a@example.com")
    await page.getByLabel("About your venue, or your question").fill("Hi")
    await page.getByRole("button", { name: "Start free trial" }).click()
    await expect(page.locator("#contact").getByRole("alert")).toContainText("Something went wrong")
  })
})

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" })
  test("hero canvas does not animate", async ({ page }) => {
    await presetConsent(page)
    await page.goto("/")
    await expect(page.getByTestId("hero-canvas")).toHaveAttribute("data-running", "false")
  })
})

test.describe("mobile 390px", () => {
  test.use({ viewport: { width: 390, height: 844 } })
  test("menu opens with aria-expanded and closes on Escape", async ({ page }) => {
    await presetConsent(page)
    await page.goto("/")
    const btn = page.getByRole("button", { name: "Open menu" })
    await btn.click()
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true")
    await expect(page.locator("#mobile-menu").getByRole("link", { name: "FAQ" })).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.locator("#mobile-menu")).toHaveCount(0)
  })
})
