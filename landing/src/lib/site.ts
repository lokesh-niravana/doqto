// The one public origin. Canonicals, the sitemap and structured data all
// derive from it, so the apex domain and http never compete with it.
export const SITE_URL = "https://www.doqto.ai";

export const APP_STORE_URL = "https://apps.apple.com/app/id6823733882";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.doqto.app";

// Pages search engines should index, in sitemap order. Left out on purpose:
// /get (redirects Android, which includes Googlebot, to the Play Store),
// /billing/done and /admin (not for search).
export const INDEXED_PAGES: {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/support", changeFrequency: "monthly", priority: 0.5 },
  { path: "/hipaa", changeFrequency: "monthly", priority: 0.5 },
  { path: "/baa", changeFrequency: "monthly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.5 },
  { path: "/delete-account", changeFrequency: "monthly", priority: 0.5 },
];
