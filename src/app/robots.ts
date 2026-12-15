import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/business";

// Served on both hosts. Every crawler is welcome, including AI search ones.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
