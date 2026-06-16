import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { getContentProvider } from "@/lib/content/local";
import { buildPersonJsonLd } from "@/lib/utils/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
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
    <html lang="en" className={`dark ${fraunces.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
