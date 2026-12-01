import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { sectors } from '@/lib/cms/editorial';

export function StrategicEngagementsSection({ full = false }: { full?: boolean }) {
  const items = full ? sectors : sectors.filter(({ slug }) => ['government', 'regulated-markets', 'digital-participation'].includes(slug));

  return (
    <section className="sector-band">
      <div className="container section-space jar-sector-layout">
        <div className="section-intro">
          <p className="eyebrow">Sectors</p>
          <h2>{full ? 'Areas of focus' : 'Where we work'}</h2>
          {!full && <Link className="text-link jar-motion-link" href="/sectors">All sectors <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        </div>
        <ul className="jar-sector-list">
          {items.map(({ slug, title, summary }) => (
            <li key={slug}>
              <Link className="jar-sector-link jar-motion-link" href={'/sectors/' + slug}>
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
