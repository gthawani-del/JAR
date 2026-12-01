import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';
import { sectors } from '@/lib/cms/editorial';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const sector = sectors.find(item => item.slug === slug);
  return sector ? { title: sector.title, description: sector.summary } : {};
}

export default async function SectorDetail({ params }: Props) {
  const { slug } = await params;
  const sector = sectors.find(item => item.slug === slug);
  if (!sector) notFound();

  return (
    <>
      <PageHero eyebrow="Sectors" title={sector.title} body={sector.summary} />
      <article className="container section-body reading">
        <Link href="/sectors" className="text-link"><ArrowLeft size={17} /> All sectors</Link>
        <h2>Advisory focus</h2>
        <p>{sector.focus}</p>
        <Link className="btn btn-primary" href="/contact">Discuss a mandate <ArrowUpRight size={17} /></Link>
      </article>
    </>
  );
}
