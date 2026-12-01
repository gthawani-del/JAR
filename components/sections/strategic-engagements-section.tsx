import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { sectors } from '@/lib/cms/editorial';

export function StrategicEngagementsSection({ full = false }: { full?: boolean }) {
  const items = full ? sectors : sectors.filter(({ slug }) => ['government', 'regulated-markets', 'digital-participation'].includes(slug));

  return (
    <section className="sector-band">
      <div className="container section-space">
        <div className="section-heading">
          <div><p className="eyebrow">Sectors</p><h2>{full ? 'Areas of focus.' : 'Where we work.'}</h2></div>
          {!full && <Link className="text-link" href="/sectors">All sectors <ArrowUpRight size={17} /></Link>}
        </div>
        <div className="feature-grid">
          {items.map(({ slug, title, summary }) => (
            <Link className="feature-link" href={'/sectors/' + slug} key={slug}>
              <ArrowUpRight size={20} className="feature-arrow" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
