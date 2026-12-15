import type { MetadataRoute } from "next";
import { services } from "@/lib/services";

const BASE_URL = "https://www.rescuesmart.de";

// Update when page content changes (a build timestamp tells crawlers nothing).
const LAST_MODIFIED = "2026-12-15";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/impressum`,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...services.map((s) => ({
      url: `${BASE_URL}/leistungen/${s.slug}`,
      lastModified: new Date(LAST_MODIFIED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
