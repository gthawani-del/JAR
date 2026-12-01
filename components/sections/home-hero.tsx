import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JarOpening } from './jar-opening';

export function HomeHero() {
  return (
    <JarOpening>
      <section className="jar-home-hero">
        <div className="container jar-home-grid">
          <div className="jar-home-copy">
            <p className="eyebrow">AI consulting for enterprises and public institutions</p>
            <h1 tabIndex={-1}>From AI strategy to working systems.</h1>
            <p>Choose where AI can improve a workflow, prove it in a pilot, and put it into use with clear human oversight.</p>
            <div className="actions">
              <Link href="/contact" className="btn jar-primary">Discuss your AI priorities <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link href="/approach" className="text-link jar-motion-link">How we work <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="jar-home-art">
            <Image src="/brand/working-session.webp" alt="Two colleagues reviewing a document together at a worktable." width={1248} height={936} priority unoptimized />
          </div>
        </div>
      </section>
    </JarOpening>
  );
}
