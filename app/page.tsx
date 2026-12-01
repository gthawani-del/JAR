import { HomeHero } from '@/components/sections/home-hero';
import { ExpertiseSection } from '@/components/sections/expertise-section';
import { StrategicEngagementsSection } from '@/components/sections/strategic-engagements-section';
import { LatestInsightsSection } from '@/components/sections/latest-insights-section';
import { AskJarSection } from '@/components/sections/ask-jar-section';

export default function Home() {
  return (
    <>
      <HomeHero />
      <ExpertiseSection />
      <StrategicEngagementsSection />
      <LatestInsightsSection />
      <AskJarSection />
    </>
  );
}
