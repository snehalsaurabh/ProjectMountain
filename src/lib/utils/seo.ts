import type { SiteSettings } from "@/lib/content/types";

export function buildPersonJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.siteName,
    description: settings.tagline,
    jobTitle: "Professional Mountaineer & Expedition Leader",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
    sameAs: settings.social.map((link) => link.url),
  };
}
