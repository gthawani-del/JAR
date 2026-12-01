import { AiQuestions } from '@/components/sections/ai-questions';
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/page-hero';
import { ExpertiseSection } from '@/components/sections/expertise-section';
import { AskJarSection } from '@/components/sections/ask-jar-section';

export const metadata: Metadata = { title: 'AI consulting services' };

export default function ExpertisePage() {
  return (
    <>
      <PageHero eyebrow="Services" title="AI advisory, engineering and governance." body="Choose what to build, test it against the way you work today, and decide how to run it with clear oversight." />
      <AiQuestions />
      <ExpertiseSection detailed />
      <AskJarSection />
    </>
  );
}
