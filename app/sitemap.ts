import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export const dynamic = "force-static"

// Bump these dates when the page content actually changes.
const pages: { path: string; lastModified: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "", lastModified: "2026-12-16", changeFrequency: "weekly", priority: 1 },
  { path: "/about-us", lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", lastModified: "2026-12-16", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", lastModified: "2025-12-25", changeFrequency: "yearly", priority: 0.4 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  // Only URLs on this host belong here; app.nexsports.in needs its own sitemap.
  return pages.map((p) => ({
    url: `${site.url}${p.path}`,
    lastModified: p.lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }))
}
