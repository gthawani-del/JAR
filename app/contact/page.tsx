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
      <PageHero eyebrow="Contact" title="Discuss your AI priorities." body="Tell us which workflow you want to improve, what you’ve tried and what you need to decide next." />
      <section className="container section-body workspace-grid">
        <ContactForm key={selected} topics={topics} initialService={selected} />
        <aside className="contact-aside">
          <h2>Advisory inquiries</h2>
          <p>We can help you choose a use case, test one in a pilot or plan how to integrate and govern an existing system.</p>
        </aside>
      </section>
    </>
  );
}
