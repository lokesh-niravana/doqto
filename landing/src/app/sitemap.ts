import type { MetadataRoute } from "next";
import { INDEXED_PAGES, SITE_URL } from "@/lib/site";

// Static export: generated once at build time into out/sitemap.xml.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PAGES.map(({ path, changeFrequency, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
