import type { Expedition } from "@/lib/content/types";

export const expeditions: Expedition[] = [
  {
    slug: "ama-dablam",
    title: "Ama Dablam",
    region: "Khumbu — Himalaya",
    country: "Nepal",
    dates: "March 2023",
    elevation: 6812,
    difficulty: "Technical",
    status: "Summited",
    type: "summit",
    excerpt:
      "A technical masterpiece of the Khumbu — the Mother's Necklace, climbed via the Southwest Ridge.",
    story:
      "Ama Dablam demands technical precision on every pitch. The Southwest Ridge is a masterclass in exposed climbing above 6,000 meters, with the iconic summit block requiring calm nerves and steady hands.",
    coverImage: "/images/design/Expeditions.png",
    gallery: ["/images/design/Expeditions.png", "/images/design/background_light_1.png"],
    featured: true,
  },
  {
    slug: "stok-kangri",
    title: "Stok Kangri",
    region: "Ladakh",
    country: "India",
    dates: "August 2022",
    elevation: 6153,
    difficulty: "Moderate",
    status: "Summited",
    type: "summit",
    excerpt:
      "The highest peak in the Stok Range — a proving ground for high-altitude leadership.",
    story:
      "Stok Kangri taught me that altitude affects everyone differently. Leading a mixed-experience team here refined my approach to acclimatization and group dynamics.",
    coverImage: "/images/design/background_light_1.png",
    gallery: ["/images/design/background_light_1.png"],
    featured: false,
  },
  {
    slug: "island-peak",
    title: "Island Peak",
    region: "Khumbu — Himalaya",
    country: "Nepal",
    dates: "October 2021",
    elevation: 6189,
    difficulty: "Moderate",
    status: "Summited",
    type: "trek",
    excerpt:
      "Imja Tse — the Island Peak — a stepping stone to greater Himalayan ambitions.",
    story:
      "The headwall above Camp I is where many first-time 6,000m climbers discover what thin air truly means. A formative expedition that shaped my mentoring approach.",
    coverImage: "/images/design/Journey.png",
    gallery: ["/images/design/Journey.png"],
    featured: false,
  },
  {
    slug: "mera-peak",
    title: "Mera Peak",
    region: "Hinku Valley",
    country: "Nepal",
    dates: "November 2020",
    elevation: 6476,
    difficulty: "Moderate",
    status: "Summited",
    type: "trek",
    excerpt:
      "The highest trekking peak in Nepal — a vast panorama of five 8,000m giants.",
    story:
      "From the summit of Mera, you can see Everest, Lhotse, Makalu, Cho Oyu, and Kangchenjunga. It is a humbling reminder of how small we are — and how vast the Himalaya truly is.",
    coverImage: "/images/design/gear_page.png",
    gallery: ["/images/design/gear_page.png"],
    featured: false,
  },
  {
    slug: "winter-gulmarg",
    title: "Winter Gulmarg",
    region: "Pir Panjal",
    country: "India",
    dates: "February 2024",
    elevation: 4200,
    difficulty: "Advanced",
    status: "Completed",
    type: "winter",
    excerpt:
      "Winter mountaineering in Kashmir — where powder meets precipice.",
    story:
      "Gulmarg in winter is a different world. Deep snow, whiteout conditions, and the ever-present avalanche risk make every decision critical. A masterclass in winter survival skills.",
    coverImage: "/images/design/contact_page.png",
    gallery: ["/images/design/contact_page.png"],
    featured: false,
  },
  {
    slug: "everest-base-camp",
    title: "Everest Base Camp Trek",
    region: "Khumbu — Himalaya",
    country: "Nepal",
    dates: "April 2019",
    elevation: 5364,
    difficulty: "Moderate",
    status: "Completed",
    type: "trek",
    excerpt:
      "The pilgrimage to the foot of the world's highest peak — where every mountaineer's journey begins.",
    story:
      "Standing at Everest Base Camp, watching the Khumbu Icefall shift and groan, I understood why this place draws people from every corner of the earth. The mountain chooses its climbers.",
    coverImage: "/images/design/landing_page_horizontal_lightmode.png",
    gallery: ["/images/design/landing_page_horizontal_lightmode.png"],
    featured: false,
  },
];
