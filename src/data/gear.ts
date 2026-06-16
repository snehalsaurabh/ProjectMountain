import type { Gear } from "@/lib/content/types";

const bg = "/images/design/background_light_1.png";

export const gear: Gear[] = [
  {
    slug: "alpha-sv-jacket",
    name: "Alpha SV Jacket",
    brand: "Arc'teryx",
    category: "Clothing",
    description:
      "The benchmark for alpine hardshells. GORE-TEX PRO construction withstands the harshest Himalayan conditions while maintaining breathability during high-output ascents.",
    image: bg,
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Material", value: "GORE-TEX PRO" },
      { label: "Weight", value: "495g" },
      { label: "Rating", value: "-20°C" },
    ],
    trustNote: "Primary shell on 12 expeditions above 6,000m",
  },
  {
    slug: "phantom-tech-boot",
    name: "Phantom Tech",
    brand: "La Sportiva",
    category: "Footwear",
    description:
      "Precision-fit alpine boot engineered for mixed terrain. The only boot I've trusted on technical routes above Camp III.",
    image: "/images/design/gear_page.png",
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Type", value: "Alpine" },
      { label: "Weight", value: "1,580g/pair" },
      { label: "Crampon", value: "Automatic" },
    ],
    trustNote: "Zero cold injuries across 15 expeditions",
  },
  {
    slug: "vector-helmet",
    name: "Vector",
    brand: "Petzl",
    category: "Safety",
    description:
      "Ultralight hybrid helmet with excellent ventilation. Essential protection without the weight penalty at altitude.",
    image: bg,
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Weight", value: "215g" },
      { label: "Certification", value: "UIAA/CE" },
      { label: "Ventilation", value: "12 ports" },
    ],
    trustNote: "Standard issue for all my teams since 2020",
  },
  {
    slug: "camalot-c4",
    name: "Camalot C4",
    brand: "Black Diamond",
    category: "Climbing",
    description:
      "The gold standard for camming devices. Reliable placement in granite, ice, and everything between.",
    image: "/images/design/Expeditions.png",
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Range", value: "#0.3–#4" },
      { label: "Material", value: "7075 T6 Aluminum" },
      { label: "Weight", value: "88–309g each" },
    ],
    trustNote: "Never failed a placement in 8 years",
  },
  {
    slug: "recon-pro-backpack",
    name: "Recon Pro 35",
    brand: "Osprey",
    category: "Camping",
    description:
      "Technical alpine pack with ice axe attachments and hydration compatibility. Balances capacity with weight for long summit pushes.",
    image: bg,
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Volume", value: "35L" },
      { label: "Weight", value: "1.2kg" },
      { label: "Harness", value: "Removable" },
    ],
    trustNote: "Summit pack on every expedition since 2021",
  },
  {
    slug: "alpha-flash-headlamp",
    name: "Alpha Flash",
    brand: "Petzl",
    category: "Essentials",
    description:
      "800-lumen rechargeable headlamp with reactive lighting. The difference between finding camp and spending a night exposed.",
    image: bg,
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Output", value: "800 lumens" },
      { label: "Battery", value: "Rechargeable" },
      { label: "Runtime", value: "12h at 200lm" },
    ],
    trustNote: "Never left base camp without it",
  },
  {
    slug: "sony-a7iv",
    name: "Alpha 7 IV",
    brand: "Sony",
    category: "Photo & Tech",
    description:
      "Full-frame mirrorless for documenting expeditions. Weather-sealed body handles Himalayan conditions while delivering editorial-quality imagery.",
    image: "/images/design/Journey.png",
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Sensor", value: "33MP Full-Frame" },
      { label: "ISO", value: "100–51200" },
      { label: "Weight", value: "658g" },
    ],
    trustNote: "Every image on this site was captured with this camera",
  },
  {
    slug: "grivel-air-tech-axe",
    name: "Air Tech Evo",
    brand: "Grivel",
    category: "Climbing",
    description:
      "Lightweight technical ice axe for steep alpine routes. The curved shaft and forged head provide secure placements on mixed terrain.",
    image: bg,
    detailImages: [bg, bg, bg],
    specs: [
      { label: "Weight", value: "465g" },
      { label: "Length", value: "55cm" },
      { label: "Rating", value: "T / B" },
    ],
    trustNote: "Trusted companion on every technical ascent",
  },
];
