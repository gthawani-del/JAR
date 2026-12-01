import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/page-hero';
import { aiServices, findAiService } from '@/lib/cms/ai-services';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata: Metadata = { title: 'Contact' };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selected = findAiService(service)?.slug;
  const topics = aiServices.map(({ slug, title }) => ({ slug, title }));
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s connect." body="Tell us what you’re working on, where you need support and what you’d like to achieve." />
      <section className="container section-body workspace-grid">
        <ContactForm key={selected} topics={topics} initialService={selected} />
        <aside className="contact-aside">
          <h2>Advisory inquiries</h2>
          <p>We work with governments and organizations on strategy, research, AI and digital transformation.</p>
        </aside>
      </section>
    </>
  );
}
