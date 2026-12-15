import { test, expect } from "@playwright/test"
import { pages } from "./helpers"

for (const path of pages) {
  test(`${path}: title and description lengths, canonical, share image`, async ({ page }) => {
    await page.goto(path)
    const title = await page.title()
    expect(title.length, title).toBeLessThan(60)
    const desc = (await page.locator('meta[name="description"]').getAttribute("content")) ?? ""
    expect(desc.length, desc).toBeGreaterThanOrEqual(50)
    expect(desc.length, desc).toBeLessThanOrEqual(155)
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    const og = await page.locator('meta[property="og:image"]').getAttribute("content")
    expect(og).toContain("opengraph-image.png")
    await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(1)
  })
}

test("structured data: Organization and FAQPage match the page", async ({ page }) => {
  await page.goto("/")
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  const data = blocks.map((b) => JSON.parse(b))
  const graph = data.flatMap((d) => d["@graph"] ?? [d])
  expect(graph.find((n) => n["@type"] === "Organization")).toMatchObject({ name: "NexSports", url: "https://nexsports.in" })
  const faq = graph.find((n) => n["@type"] === "FAQPage")
  expect(faq).toBeTruthy()
  const visible = await page.locator("#faq [data-slot=accordion-trigger]").allTextContents()
  expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(visible.map((t) => t.trim()))
})

test("sitemap lists only this host, robots points at it", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text()
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  expect(locs).toEqual(["https://nexsports.in", "https://nexsports.in/about-us", "https://nexsports.in/privacy", "https://nexsports.in/terms"])
  const robots = await (await request.get("/robots.txt")).text()
  expect(robots).toContain("Sitemap: https://nexsports.in/sitemap.xml")
  const img = await request.get("/opengraph-image.png")
  expect(img.headers()["content-type"]).toBe("image/png")
})
