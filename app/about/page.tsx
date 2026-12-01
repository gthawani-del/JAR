import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About JAR" title="An AI consultancy for enterprises and public institutions." body="JAR helps teams decide where AI can improve their work and how to test it before committing to a wider rollout." />
      <section className="container section-body reading">
        <h2>How we work</h2>
        <p>We start with the people who own a workflow. Together we identify what slows it down, what evidence a pilot needs, and which decisions should stay with people.</p>
        <Link className="btn btn-primary" href="/approach">Explore our approach <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
