import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Caveat } from "next/font/google";
import { getContentProvider } from "@/lib/content/local";
import { buildPersonJsonLd } from "@/lib/utils/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const provider = getContentProvider();
const settings = await provider.getSiteSettings();

export const metadata: Metadata = {
  title: {
    default: `${settings.siteName} — Mountaineer & Expedition Leader`,
    template: `%s — ${settings.siteName}`,
  },
  description: settings.tagline,
  openGraph: {
    title: `${settings.siteName} — Mountaineer & Expedition Leader`,
    description: settings.tagline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: settings.siteName,
    description: settings.tagline,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildPersonJsonLd(settings);

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${caveat.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
