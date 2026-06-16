import type { Achievement } from "@/lib/content/types";

export const achievements: Achievement[] = [
  {
    label: "Expeditions",
    value: 18,
    description: "Completed",
  },
  {
    label: "Countries",
    value: 7,
    description: "Explored",
  },
  {
    label: "Summits",
    value: 12,
    description: "Above 6,000m",
  },
  {
    label: "Altitude Gained",
    value: 68420,
    suffix: "+",
    description: "Meters total",
  },
  {
    label: "Years Climbing",
    value: 15,
    suffix: "+",
    description: "In the mountains",
  },
  {
    label: "Rescues Assisted",
    value: 4,
    description: "Lives saved",
  },
];
