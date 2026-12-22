import type { MetadataRoute } from "next";
import { clinic } from "@/data/clinic";

export const dynamic = "force-static";

/** Blocks search engines until the site is live. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(clinic.isLive ? { allow: "/" } : { disallow: "/" }) },
    sitemap: `${clinic.url}/sitemap.xml`,
  };
}
