import { getContentProvider } from "@/lib/content/local";
import { PageShell } from "@/components/layout/PageShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ExpeditionsSection } from "@/components/sections/ExpeditionsSection";
import { LogbookSection } from "@/components/sections/LogbookSection";
import { SummitStatsSection } from "@/components/sections/SummitStatsSection";
import { GearShowcaseSection } from "@/components/sections/GearShowcaseSection";
import { SummitSection } from "@/components/sections/SummitSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const provider = getContentProvider();

  const [settings, expeditions, achievements, gear, journeyChapters, logbookEntries] =
    await Promise.all([
      provider.getSiteSettings(),
      provider.getExpeditions(),
      provider.getAchievements(),
      provider.getGear(),
      provider.getJourneyChapters(),
      provider.getLogbookEntries(),
    ]);

  return (
    <PageShell settings={settings}>
      <HeroSection settings={settings} />
      <JourneySection settings={settings} chapters={journeyChapters} />
      <ExpeditionsSection expeditions={expeditions} achievements={achievements} />
      <LogbookSection entries={logbookEntries} />
      <SummitStatsSection achievements={achievements} />
      <GearShowcaseSection gear={gear} />
      <SummitSection settings={settings} />
      <ContactSection settings={settings} />
    </PageShell>
  );
}
