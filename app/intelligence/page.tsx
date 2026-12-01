import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/page-hero';
import { LatestInsightsSection } from '@/components/sections/latest-insights-section';

export const metadata: Metadata = { title: 'Intelligence' };

export default function IntelligencePage() {
  return (
    <>
      <PageHero eyebrow="Intelligence" title="Research and perspectives." body="Practical frameworks for public-sector modernization, intelligent systems and regulated markets." />
      <LatestInsightsSection index />
    </>
  );
}
