import type { Metadata } from 'next';
import { AskJarConsole } from '@/components/forms/ask-jar-console';
import { PageHero } from '@/components/sections/page-hero';
import { prompts } from '@/lib/cms/data';

export const metadata: Metadata = { title: 'Ask JAR' };

export default async function AskJarPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; example?: string | string[] }> }) {
  const { q, example } = await searchParams;
  const draft = typeof q === 'string' ? q.slice(0, 4000) : prompts[Number(example) - 1];

  return (
    <>
      <PageHero eyebrow="Ask JAR" title="Submit a strategic question." body="Share a decision you’re working through. Add your contact details if you’d like the advisory team to follow up." />
      <section className="container section-body">
        <AskJarConsole key={draft} initialQuestion={draft} />
      </section>
    </>
  );
}
