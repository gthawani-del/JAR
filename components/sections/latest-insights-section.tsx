import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { briefs } from '@/lib/cms/editorial';

export function LatestInsightsSection({ index = false }: { index?: boolean }) {
  const featured = briefs[2];
  const others = briefs.filter(brief => brief !== featured);

  return (
    <section className="container section-space jar-briefs">
      <div className="section-heading">
        <div><p className="eyebrow">Insights</p><h2>Advisory briefs</h2></div>
        {!index && <Link className="text-link jar-motion-link" href="/intelligence">All briefs <ArrowUpRight size={17} aria-hidden="true" /></Link>}
      </div>
      <div className="jar-brief-layout">
        <Link href={'/intelligence/' + featured.slug} className="jar-featured-brief jar-motion-link">
          <span>{featured.category}</span>
          <h3>{featured.title}</h3>
          <p>{featured.summary}</p>
          <ArrowUpRight size={23} aria-hidden="true" />
        </Link>
        <ul className="jar-brief-index">
          {others.map(({ slug, title, summary, category }) => (
            <li key={slug}>
              <Link className="jar-brief-link jar-motion-link" href={'/intelligence/' + slug}>
                <span>{category}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
