import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { briefs } from '@/lib/cms/editorial';

export function LatestInsightsSection({ index = false }: { index?: boolean }) {
  return (
    <section className="container section-space">
      <div className="section-heading">
        <div><p className="eyebrow">Intelligence</p><h2>Advisory briefs.</h2></div>
        {!index && <Link className="text-link" href="/intelligence">All briefs <ArrowUpRight size={17} /></Link>}
      </div>
      <div className="feature-grid">
        {briefs.map(({ slug, title, summary, category }) => (
          <Link className="feature-link brief-link" href={'/intelligence/' + slug} key={slug}>
            <div className="brief-top"><span>{category}</span><ArrowUpRight size={20} aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
