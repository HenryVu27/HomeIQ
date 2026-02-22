import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://homeiq.com";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/results"] },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
