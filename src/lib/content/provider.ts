import type {
  Achievement,
  Expedition,
  Gear,
  JourneyChapter,
  LogbookEntry,
  SiteSettings,
  TimelineMilestone,
} from "./types";

export interface ContentProvider {
  getSiteSettings(): Promise<SiteSettings>;
  getExpeditions(): Promise<Expedition[]>;
  getAchievements(): Promise<Achievement[]>;
  getGear(): Promise<Gear[]>;
  getTimeline(): Promise<TimelineMilestone[]>;
  getJourneyChapters(): Promise<JourneyChapter[]>;
  getLogbookEntries(): Promise<LogbookEntry[]>;
}
