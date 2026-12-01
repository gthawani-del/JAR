import Link from 'next/link';
import { ArrowUpRight, Compass, FlaskConical, ShieldCheck } from 'lucide-react';
import { JarMark } from '@/components/brand/jar-mark';
import { JarOpening } from './jar-opening';

const stages = [
  ['Assess', 'Prioritized use cases', 'Map the work, test data readiness, and agree which opportunity to pilot.', Compass],
  ['Design', 'Pilot design', 'Build around one workflow and compare results with the current process.', FlaskConical],
  ['Deploy', 'Rollout plan and human oversight', 'Set who owns the system, what people review, and when to pause or expand.', ShieldCheck],
] as const;

export function HomeHero() {
  return (
    <JarOpening>
      <section className="jar-home-hero">
        <div className="container jar-home-grid">
          <div className="jar-home-copy">
            <h1 tabIndex={-1}>From AI strategy to working systems.</h1>
            <p>JAR is an AI consultancy for organizations deciding what to build, how to prove it works, and how to run it responsibly.</p>
            <Link href="/contact" className="btn jar-primary">
              Discuss your AI priorities <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="jar-home-art"><JarMark /></div>
          <ol className="jar-stages" aria-label="How JAR works">
            {stages.map(([stage, title, detail, Icon]) => (
              <li key={stage}>
                <h2><Icon size={25} aria-hidden="true" />{stage}</h2>
                <strong>{title}</strong>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </JarOpening>
  );
}
