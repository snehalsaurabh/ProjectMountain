import { getContentProvider } from "@/lib/content/local";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { BaseCampSection } from "@/components/sections/BaseCampSection";
import { RopeTimelineSection } from "@/components/sections/RopeTimelineSection";
import { ExpeditionLogbookSection } from "@/components/sections/ExpeditionLogbookSection";
import { SummitStatsSection } from "@/components/sections/SummitStatsSection";
import { GearShowcaseSection } from "@/components/sections/GearShowcaseSection";
import { SummitSection } from "@/components/sections/SummitSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const provider = getContentProvider();

  const [settings, expeditions, achievements, gear, timeline] =
    await Promise.all([
      provider.getSiteSettings(),
      provider.getExpeditions(),
      provider.getAchievements(),
      provider.getGear(),
      provider.getTimeline(),
    ]);

  return (
    <PageShell settings={settings}>
      <HeroSection settings={settings} />
      <BaseCampSection settings={settings} />
      <RopeTimelineSection milestones={timeline} />
      <ExpeditionLogbookSection expeditions={expeditions} />
      <SummitStatsSection achievements={achievements} />
      <GearShowcaseSection gear={gear} />
      <SummitSection settings={settings} />
      <ContactSection settings={settings} />
    </PageShell>
  );
}
