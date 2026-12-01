import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JarLogo } from '@/components/brand/jar-logo';
import { aiServices } from '@/lib/cms/ai-services';

const resources = [
  { label: 'How we work', href: '/approach' },
  { label: 'Technology patterns', href: '/technologies' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Advisory briefs', href: '/intelligence' },
  { label: 'About JAR', href: '/about' },
  { label: 'Ask JAR', href: '/ask-jar' },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <JarLogo />
            <p>AI consulting for enterprises and public institutions.</p>
            <Link href="/contact" className="text-link jar-motion-link">Discuss your AI priorities <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <nav aria-label="Consulting services">
            <h2>Services</h2>
            {aiServices.map(({ slug, title }) => <Link href={`/expertise/${slug}`} key={slug}>{title}</Link>)}
          </nav>
          <nav aria-label="JAR resources">
            <h2>Explore JAR</h2>
            {resources.map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
        </div>
        <div className="footer-base">© {new Date().getFullYear()} JAR Advisory</div>
      </div>
    </footer>
  );
}
