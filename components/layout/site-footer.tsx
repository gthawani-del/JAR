import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { JarLogo } from '@/components/brand/jar-logo';
import { siteNavigation } from '@/lib/cms/editorial';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div><JarLogo /><p>Strategic advisory for complex decisions.</p></div>
          <nav aria-label="Footer navigation">
            {siteNavigation.map(({ label, href }) => <Link href={href} key={href}>{label}</Link>)}
            <Link href="/contact">Contact <ArrowUpRight size={15} /></Link>
          </nav>
        </div>
        <div className="footer-base">© {new Date().getFullYear()} JAR Advisory</div>
      </div>
    </footer>
  );
}
