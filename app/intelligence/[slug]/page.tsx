import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';
import { briefs } from '@/lib/cms/editorial';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return briefs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const brief = briefs.find(item => item.slug === slug);
  return brief ? { title: brief.title, description: brief.summary } : {};
}

export default async function InsightDetail({ params }: Props) {
  const { slug } = await params;
  const brief = briefs.find(item => item.slug === slug);
  if (!brief) notFound();

  return (
    <>
      <PageHero eyebrow={brief.category} title={brief.title} body={brief.summary} />
      <article className="container section-body reading">
        <Link href="/intelligence" className="text-link"><ArrowLeft size={17} /> All briefs</Link>
        {brief.sections.map(([title, body]) => (
          <section key={title}><h2>{title}</h2><p>{body}</p></section>
        ))}
      </article>
    </>
  );
}
