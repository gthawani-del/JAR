import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';
import { AiReadiness } from '@/components/sections/ai-readiness';

export const metadata: Metadata = {
  title: 'Our AI consulting approach',
  description: 'How JAR helps organizations prioritize AI use cases, evaluate a pilot, and put controls in place for rollout.',
};

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Approach" title="From a business decision to a working system." body="We start with the workflow, agree what success looks like, and carry that evidence into the rollout decision." />
      <AiReadiness heading="Find your starting point" />
      <section className="container section-space reading">
        <h2>How we decide whether to expand a pilot</h2>
        <p>We compare results with the original workflow, review failures with the team that owns the process, and check that people can override or pause the system. The next decision is to expand, revise the scope, or stop the pilot.</p>
        <Link href="/contact" className="btn btn-primary">Discuss your AI priorities <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
