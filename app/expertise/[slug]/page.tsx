import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';
import { aiServices, findAiService } from '@/lib/cms/ai-services';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aiServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = findAiService(slug);
  return service ? { title: service.title, description: service.summary } : {};
}

export default async function AiServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findAiService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero eyebrow="AI consulting" title={service.title} body={service.summary} />
      <section className="container section-body reading" aria-labelledby="service-deliverables">
        <Link href="/expertise" className="text-link"><ArrowLeft size={17} aria-hidden="true" /> All expertise</Link>
        <h2 id="service-deliverables">What an engagement can deliver</h2>
        <dl className="service-deliverables">
          {service.deliverables.map(([title, detail]) => (
            <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
        <Link href={`/contact?service=${service.slug}`} className="btn btn-primary">Discuss your AI priorities <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}
