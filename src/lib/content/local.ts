import { achievements } from "@/data/achievements";
import { expeditions } from "@/data/expeditions";
import { gear } from "@/data/gear";
import { journeyChapters } from "@/data/journey-chapters";
import { logbookEntries } from "@/data/logbook";
import { siteSettings } from "@/data/site-settings";
import { timeline } from "@/data/timeline";
import type { ContentProvider } from "./provider";

export const localContentProvider: ContentProvider = {
  async getSiteSettings() {
    return siteSettings;
  },
  async getExpeditions() {
    return expeditions;
  },
  async getAchievements() {
    return achievements;
  },
  async getGear() {
    return gear;
  },
  async getTimeline() {
    return timeline;
  },
  async getJourneyChapters() {
    return journeyChapters;
  },
  async getLogbookEntries() {
    return logbookEntries;
  },
};

export function getContentProvider(): ContentProvider {
  return localContentProvider;
}
