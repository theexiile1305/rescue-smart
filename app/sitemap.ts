import type { MetadataRoute } from "next";
import { services } from "@/lib/services";

const BASE_URL = "https://www.rescuesmart.de";

// Bump a page's date only when its content changes (a build timestamp or one
// shared date tells crawlers nothing). Service dates live in lib/services.ts.
const pages = [
  { path: "", lastModified: "2026-12-15", priority: 1.0 },
  { path: "/about", lastModified: "2026-12-15", priority: 0.8 },
  { path: "/einzugsgebiet", lastModified: "2026-12-15", priority: 0.7 },
  { path: "/contact", lastModified: "2026-12-15", priority: 0.7 },
  { path: "/impressum", lastModified: "2026-12-15", priority: 0.3 },
  { path: "/privacy-policy", lastModified: "2026-12-15", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({
      url: `${BASE_URL}${p.path}`,
      lastModified: new Date(p.lastModified),
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: `${BASE_URL}/leistungen/${s.slug}`,
      lastModified: new Date(s.lastModified),
      priority: 0.8,
    })),
  ];
}
