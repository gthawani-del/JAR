'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { JarLogo } from '@/components/brand/jar-logo';
import { aiServices } from '@/lib/cms/ai-services';
import { siteNavigation } from '@/lib/cms/editorial';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  const [openAt, setOpenAt] = useState<string>();
  const servicesMenu = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const expanded = openAt === pathname;
  const close = () => setOpenAt(undefined);

  function navigation(onClick?: () => void) {
    return siteNavigation.map(({ label, href }) => {
      const current = pathname === href;
      const active = current || pathname.startsWith(href + '/');
      if (href === '/expertise' && !onClick) {
        return (
          <details key={href} className="desktop-services" ref={servicesMenu} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
          }}>
            <summary data-active={active}>{label}<ChevronDown size={14} aria-hidden="true" /></summary>
            <ul>
              <li><Link href={href} aria-current={current ? 'page' : undefined} onClick={() => { if (servicesMenu.current) servicesMenu.current.open = false; }}>All services</Link></li>
              {aiServices.map(({ slug, title }) => (
                <li key={slug}><Link href={`/expertise/${slug}`} aria-current={pathname === `/expertise/${slug}` ? 'page' : undefined} onClick={() => { if (servicesMenu.current) servicesMenu.current.open = false; }}>{title}</Link></li>
              ))}
            </ul>
          </details>
        );
      }
      return <Link key={href} href={href} aria-current={current ? 'page' : undefined} data-active={active} onClick={onClick}>{label}</Link>;
    });
  }

  return (
    <header className="site-header" data-homepage={pathname === '/' || undefined} onKeyDown={event => {
      if (event.key === 'Escape' && servicesMenu.current?.open) {
        servicesMenu.current.open = false;
        servicesMenu.current.querySelector('summary')?.focus();
      }
      if (event.key === 'Escape' && expanded) {
        close();
        menuButton.current?.focus();
      }
    }}>
      <div className="container header-row">
        <JarLogo onNavigate={close} />
        <nav className="desktop-nav" aria-label="Main navigation">{navigation()}</nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="btn header-contact">Let’s connect <ArrowUpRight size={16} /></Link>
          <button
            ref={menuButton}
            type="button"
            className="icon-button mobile-menu-button"
            aria-label={expanded ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-navigation"
            aria-expanded={expanded}
            onClick={() => setOpenAt(expanded ? undefined : pathname)}
          >
            {expanded ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="container mobile-nav" data-lenis-prevent hidden={!expanded} aria-label="Mobile navigation">
        {navigation(close)}
        <details className="mobile-services">
          <summary>AI consulting services <ChevronDown size={15} aria-hidden="true" /></summary>
          {aiServices.map(({ slug, title }) => (
            <Link key={slug} href={`/expertise/${slug}`} aria-current={pathname === `/expertise/${slug}` ? 'page' : undefined} onClick={close}>{title}</Link>
          ))}
        </details>
        <Link href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} onClick={close}>Contact <ArrowUpRight size={16} /></Link>
      </nav>
    </header>
  );
}
