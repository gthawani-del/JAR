import { AiReadiness } from '@/components/sections/ai-readiness';
import { AiQuestions } from '@/components/sections/ai-questions';
import { HomeHero } from '@/components/sections/home-hero';
import { ExpertiseSection } from '@/components/sections/expertise-section';
import { StrategicEngagementsSection } from '@/components/sections/strategic-engagements-section';
import { LatestInsightsSection } from '@/components/sections/latest-insights-section';
import { AskJarSection } from '@/components/sections/ask-jar-section';

export default function Home() {
  return (
    <>
      <HomeHero />
      <AiReadiness />
      <AiQuestions />
      <ExpertiseSection />
      <StrategicEngagementsSection />
      <LatestInsightsSection />
      <AskJarSection />
    </>
  );
}
