import type { MetadataRoute } from "next";
import { siteConfig } from "@/assets";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/worker", "/hr", "/accounts"],
    },
    sitemap: `${siteConfig.seo.siteUrl}/sitemap.xml`,
  };
}
