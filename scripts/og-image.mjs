// Renders the social share card from scripts/og-image.html (drawn in HTML/CSS, no AI images).
// Usage: node scripts/og-image.mjs   -> writes app/opengraph-image.png and app/twitter-image.png
import { chromium } from "@playwright/test"
import { copyFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const html = fileURLToPath(new URL("./og-image.html", import.meta.url))
const out = fileURLToPath(new URL("../app/opengraph-image.png", import.meta.url))
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(`file://${html}`, { waitUntil: "networkidle" })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: out })
copyFileSync(out, out.replace("opengraph-image", "twitter-image"))
await browser.close()
console.log("wrote", out)
