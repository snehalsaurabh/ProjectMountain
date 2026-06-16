import type { Gear } from "@/lib/content/types";

export const gear: Gear[] = [
  {
    slug: "phantom-alpine-boot",
    name: "Phantom Alpine",
    brand: "La Sportiva",
    category: "Footwear",
    description:
      "Precision-fit alpine boot engineered for mixed terrain above 6,000 meters. Tested across fourteen 8,000m peaks.",
    image: "/images/gear-boot.svg",
    trustNote: "18 expeditions, zero cold injuries",
  },
  {
    slug: "summit-pro-harness",
    name: "Summit Pro",
    brand: "Black Diamond",
    category: "Safety",
    description:
      "Ultralight harness with ice clipper slots and reinforced tie-in point. The only harness I've trusted above Camp IV.",
    image: "/images/gear-harness.svg",
    trustNote: "Primary harness since 2019",
  },
  {
    slug: "ghost-9000-jacket",
    name: "Ghost 9000",
    brand: "The North Face",
    category: "Insulation",
    description:
      "800-fill down expedition parka rated to -40°C. The difference between discomfort and hypothermia above 7,500m.",
    image: "/images/gear-jacket.svg",
    trustNote: "Survived K2's infamous 2023 storm",
  },
  {
    slug: "vertex-helmet",
    name: "Vertex Vent",
    brand: "Petzl",
    category: "Protection",
    description:
      "Ventilated alpine helmet with headlamp clips and goggle compatibility. Lightweight without compromising protection.",
    image: "/images/gear-helmet.svg",
    trustNote: "Standard issue for all my teams",
  },
];
