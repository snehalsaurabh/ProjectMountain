import type { Expedition } from "@/lib/content/types";

export const expeditions: Expedition[] = [
  {
    slug: "everest-south-col",
    title: "Everest South Col",
    region: "Nepal — Himalaya",
    dates: "April – May 2024",
    elevation: 8849,
    excerpt:
      "Leading a commercial-free ascent via the traditional South Col route, prioritizing team safety above summit fever.",
    story:
      "At 8,000 meters, every decision compounds. This expedition was defined not by the summit push, but by the weather window we waited for — and the discipline to descend when others pushed on.",
    coverImage: "/images/expedition-everest.svg",
    gallery: [
      "/images/expedition-everest.svg",
      "/images/expedition-k2.svg",
    ],
    featured: true,
  },
  {
    slug: "k2-abrupt-south",
    title: "K2 — Abruzzi Spur",
    region: "Pakistan — Karakoram",
    dates: "June – August 2023",
    elevation: 8611,
    excerpt:
      "A 62-day siege-style expedition on the world's second highest and most unforgiving peak.",
    story:
      "K2 demands respect in a language older than words. We spent three weeks acclimatizing below Camp III before a narrow weather window opened for the summit bid.",
    coverImage: "/images/expedition-k2.svg",
    gallery: ["/images/expedition-k2.svg"],
    featured: true,
  },
  {
    slug: "denali-west-rib",
    title: "Denali West Rib",
    region: "Alaska — USA",
    dates: "May – June 2022",
    elevation: 6190,
    excerpt:
      "Technical alpine-style ascent on the West Rib, training ground for high-altitude leadership.",
    story:
      "Denali teaches humility. The West Rib is a masterclass in crevasse navigation, cold management, and the psychology of small teams in vast wilderness.",
    coverImage: "/images/expedition-denali.svg",
    gallery: ["/images/expedition-denali.svg"],
    featured: false,
  },
  {
    slug: "aconcagua-polish-glacier",
    title: "Aconcagua Polish Glacier",
    region: "Argentina — Andes",
    dates: "January 2021",
    elevation: 6961,
    excerpt:
      "Winter ascent via the Polish Glacier direct — a test of resolve in the Southern Hemisphere's highest peak.",
    story:
      "Winter on Aconcagua strips away every comfort. Wind speeds exceeded 120 km/h at Camp II. We summited in a brief lull between systems.",
    coverImage: "/images/expedition-aconcagua.svg",
    gallery: ["/images/expedition-aconcagua.svg"],
    featured: false,
  },
];
