import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About JAR" title="Strategic advisory for complex environments." body="JAR Advisory works with governments and organizations navigating decisions at the intersection of policy, technology and public trust." />
      <section className="container section-body reading">
        <h2>How we work</h2>
        <p>We frame the decision, identify the evidence and constraints that matter, and turn that analysis into options an organization can act on.</p>
        <Link className="btn btn-primary" href="/contact">Let’s connect <ArrowUpRight size={17} /></Link>
      </section>
    </>
  );
}
