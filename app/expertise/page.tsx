import { AiQuestions } from '@/components/sections/ai-questions';
import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/page-hero';
import { ExpertiseSection } from '@/components/sections/expertise-section';
import { AskJarSection } from '@/components/sections/ask-jar-section';

export const metadata: Metadata = { title: 'Expertise' };

export default function ExpertisePage() {
  return (
    <>
      <PageHero eyebrow="Expertise" title="Advisory for complex decisions." body="Strategy, research and digital systems for public institutions and regulated markets." />
      <AiQuestions />
      <ExpertiseSection detailed />
      <AskJarSection />
    </>
  );
}
