export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface Expedition {
  slug: string;
  title: string;
  region: string;
  dates: string;
  elevation: number;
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
}

export interface Gear {
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  image: string;
  trustNote: string;
}

export interface TimelineMilestone {
  year: number;
  title: string;
  elevation: number;
  description: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  baseCampIntro: string;
  baseCampPortrait: string;
  summitStatement: string;
  contactEmail: string;
  social: SocialLink[];
}
