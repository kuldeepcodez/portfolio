import type { MetadataRoute } from "next";
import { cvUrl, siteUrl } from "@/lib/business";

// One sitemap for both hosts; robots.ts points to it from each of them.
// Change a date only when that page's content really changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: "2026-12-15" },
    { url: cvUrl, lastModified: "2026-12-15" },
    { url: `${siteUrl}/privacy`, lastModified: "2026-12-15" },
  ];
}
