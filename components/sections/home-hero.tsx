import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JarMark } from '@/components/brand/jar-mark';
import { JarOpening } from './jar-opening';

const stages = [
  ['Assess', 'Prioritized use cases', 'Screen opportunities by business value and readiness.'],
  ['Design', 'Pilot design', 'Define the workflow, success criteria, and test scope.'],
  ['Deploy', 'Rollout plan and human oversight', 'Set ownership, monitoring, and escalation before rollout.'],
];

export function HomeHero() {
  return (
    <JarOpening>
      <section className="jar-home-hero">
        <div className="container jar-home-grid">
          <div className="jar-home-copy">
            <h1 tabIndex={-1}>From AI strategy to working systems.</h1>
            <p>JAR helps organizations decide where to use AI, design a pilot, and plan a responsible rollout.</p>
            <Link href="/contact" className="btn jar-primary">
              Discuss your AI priorities <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="jar-home-art"><JarMark /></div>
          <ol className="jar-stages" aria-label="How JAR works">
            {stages.map(([stage, title, detail]) => (
              <li key={stage}>
                <h2>{stage}</h2>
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
