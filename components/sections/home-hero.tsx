import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Strategy · Intelligence · AI</p>
          <h1>Complex inputs.<br /><em>Clear strategy.</em></h1>
          <p className="hero-summary">Strategic advisory, intelligence and AI solutions for governments, regulated industries and emerging digital ecosystems.</p>
          <div className="actions">
            <Link href="/contact" className="btn btn-primary">Let’s connect <ArrowUpRight size={18} /></Link>
            <Link href="/expertise" className="text-link">Explore expertise <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-grid-lines" />
          <Image src="/brand/jar-mark.webp" alt="" width={880} height={960} priority unoptimized />
        </div>
      </div>
    </section>
  );
}
