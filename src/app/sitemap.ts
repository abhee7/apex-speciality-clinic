import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";
import { clinic } from "@/data/clinic";
import { treatments } from "@/data/treatments";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "about", "treatments", "doctors", "gallery", "blog", "contact", "appointment",
    ...treatments.map((t) => `treatments/${t.slug}`),
    ...blogs.map((b) => `blog/${b.slug}`),
  ];
  return paths.map((p) => ({ url: `${clinic.url}/${p && `${p}/`}` }));
}
