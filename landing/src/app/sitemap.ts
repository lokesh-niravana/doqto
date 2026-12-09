import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

// /get is left out on purpose: it redirects Android, which includes
// Googlebot, to the Play Store. The homepage keeps its trailing slash to match
// its canonical and every internal link.
const routes = ["/", "/clinical-communication-software", "/support", "/hipaa", "/hipaa-compliant-texting", "/hipaa-business-associate-agreement", "/baa", "/privacy", "/terms", "/delete-account"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.5,
  }));
}
