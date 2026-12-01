import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { expertise } from '@/lib/cms/data';

export function ExpertiseSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="container section-space" aria-label="Advisory capabilities">
      <div className="section-split">
        <div className="section-intro">
          <p className="eyebrow">Expertise</p>
          <h2>How we can help.</h2>
          <p>Six capabilities spanning policy, research and digital delivery.</p>
          {detailed
            ? <Link className="text-link" href="/contact">Discuss a mandate <ArrowRight size={17} /></Link>
            : <Link className="text-link" href="/expertise">Explore expertise <ArrowRight size={17} /></Link>}
        </div>
        <div className="editorial-list">
          {expertise.map(([title, body], index) => (
            <article className="capability-row" id={'capability-' + (index + 1)} key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
