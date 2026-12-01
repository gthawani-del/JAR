import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/page-hero';
import { StrategicEngagementsSection } from '@/components/sections/strategic-engagements-section';

export const metadata: Metadata = { title: 'Sectors' };

export default function SectorsPage() {
  return (
    <>
      <PageHero eyebrow="Sectors" title="Where we work." body="We advise organizations whose decisions bring together policy, technology, public trust and market design." />
      <StrategicEngagementsSection full />
    </>
  );
}
