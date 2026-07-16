export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface Expedition {
  slug: string;
  title: string;
  region: string;
  country: string;
  dates: string;
  elevation: number;
  difficulty: string;
  status: string;
  type: "summit" | "trek" | "winter";
  excerpt: string;
  story: string;
  coverImage: string;
  gallery: string[];
  featured: boolean;
}

export interface Achievement {
  label: string;
  value: number;
  suffix?: string;
  description?: string;
}

export interface GearSpec {
  label: string;
  value: string;
}

export interface Gear {
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  image: string;
  detailImages: string[];
  specs: GearSpec[];
  trustNote: string;
}

export interface TimelineMilestone {
  year: number;
  title: string;
  elevation: number;
  description: string;
}

export interface JourneyChapter {
  slug: string;
  index: number;
  title: string;
  subheading: string;
  excerpt: string;
  story: string;
  image: string;
  gallery: string[];
  imagePosition: "left" | "right";
}

export interface LogbookEntry {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  image: string;
  handwrittenNote?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  heroHeadline: string;
  heroHeadlineLine2?: string;
  heroSubheadline: string;
  journeyIntro: string;
  journeyQuote: string;
  baseCampIntro: string;
  baseCampPortrait: string;
  summitStatement: string;
  contactEmail: string;
  contactLocation: string;
  contactAvailability: string;
  pressEmail: string;
  instagramHandle: string;
  social: SocialLink[];
}
