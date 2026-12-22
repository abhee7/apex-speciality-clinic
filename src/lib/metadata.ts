import type { Metadata } from "next";
import { clinic } from "@/data/clinic";

type PageMeta = { title: string; description: string; path: string; type?: "website" | "article" };

/** Title, description, canonical URL and social tags for one page. */
export function pageMetadata({ title, description, path, type = "website" }: PageMeta): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${clinic.name}`;
  const url = path === "/" ? "/" : `${path}/`;
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: "A practitioner talking with a patient in a bright clinic room" };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, type, siteName: clinic.name, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
