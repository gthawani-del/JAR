'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { JarMark, jarCut } from '@/components/brand/jar-mark';

export function JarOpening({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const splash = useRef<HTMLDivElement>(null);
  const enter = useRef<HTMLAnchorElement>(null);
  const home = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = root.current;
    const stage = splash.current;
    const link = enter.current;
    const destination = home.current;
    if (!section || !stage || !link || !destination) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 901px) and (hover: hover) and (pointer: fine)',
    }, context => {
      if (!context.conditions?.motion) return;

      const upper = stage.querySelector<HTMLElement>('.jar-splash-upper');
      const lower = stage.querySelector<HTMLElement>('.jar-splash-lower');
      const mark = upper?.querySelector('svg');
      const header = document.querySelector<HTMLElement>('.site-header');
      const homeArt = destination.querySelector<HTMLElement>('.jar-home-art');
      if (!upper || !lower || !mark || !header || !homeArt) return;

      section.dataset.motion = '';
      const lenis = context.conditions.desktop ? new Lenis({ autoRaf: false, stopInertiaOnNavigate: true }) : undefined;
      let entryTween: gsap.core.Tween | undefined;
      const tick = (time: number) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      function sizeCut() {
        if (!section || !stage || !mark || !header) return;
        section.style.setProperty('--jar-header-height', `${header.offsetHeight}px`);
        const { clientWidth: width, clientHeight: height } = stage;
        const { width: markWidth, height: markHeight } = mark.getBoundingClientRect();
        const angle = jarCut.rise / jarCut.run;
        // Pass the seam through the tip using the same slope as the mark's diagonal.
        const tipX = (width - markWidth) / 2 + markWidth * (92 / 348);
        const tipY = (height - markHeight) / 2 + markHeight * (261 / 400);
        const left = tipY + tipX * angle;
        const right = left - width * angle;
        stage.style.setProperty('--jar-cut-left', `${left}px`);
        stage.style.setProperty('--jar-cut-right', `${right}px`);
      }

      sizeCut();
      const observer = new ResizeObserver(sizeCut);
      observer.observe(stage);
      observer.observe(header);
      const traces = [...stage.querySelectorAll<SVGPathElement>('[data-jar-trace]')];
      const pens = [...stage.querySelectorAll<SVGCircleElement>('[data-jar-pen]')];
      const lengths = traces.map(path => path.getTotalLength());
      const progress = { value: 0 };
      const construction = stage.querySelectorAll('[data-jar-construction]');
      const fill = stage.querySelectorAll('[data-jar-fill]');
      gsap.set(traces, { strokeDasharray: 1, strokeDashoffset: 1 });

      const draw = gsap.timeline()
        .fromTo(fill, { opacity: 0 }, { opacity: 1, duration: .5, ease: 'power2.out' }, 1.88)
        .fromTo(construction, { opacity: 0 }, { opacity: 1, duration: .32 }, 0)
        .to(progress, {
          value: 1, duration: 1.7, ease: 'power1.inOut',
          onUpdate: () => {
            gsap.set(traces, { strokeDashoffset: 1 - progress.value });
            traces.forEach((path, index) => {
              const point = path.getPointAtLength(lengths[index] * progress.value);
              pens[index]?.setAttribute('cx', String(point.x));
              pens[index]?.setAttribute('cy', String(point.y));
            });
          },
        }, .18)
        .to(construction, { opacity: 0, duration: .43 }, 1.95);

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: () => `top ${header.offsetHeight}px`,
          end: () => '+=' + (destination.getBoundingClientRect().top - section.getBoundingClientRect().top),
          scrub: .32,
          invalidateOnRefresh: true,
          onUpdate: self => {
            if (self.progress > .4 && draw.progress() < 1) draw.timeScale(1.6);
            link.inert = self.progress > .38;
          },
        },
      });

      reveal
        .to('.jar-splash-copy', { opacity: 0, y: -22, duration: .32, ease: 'power2.inOut' }, .1)
        .to(upper, { xPercent: 36, yPercent: -108, duration: .78, ease: 'power2.inOut' }, .22)
        .to(lower, { xPercent: -36, yPercent: 108, duration: .78, ease: 'power2.inOut' }, .22)
        .fromTo(homeArt, { opacity: 0 }, { opacity: 1, duration: .2, ease: 'power1.out' }, .8);

      function focusDestination() {
        destination?.querySelector('h1')?.focus({ preventScroll: true });
      }

      let navigatingToHome = false;
      function enterHome(event: MouseEvent) {
        if (!destination || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigatingToHome = true;
        const finish = () => {
          navigatingToHome = false;
          focusDestination();
        };
        if (lenis) {
          lenis.scrollTo(destination, { duration: 2.1, easing: t => t * t * (3 - 2 * t), onComplete: finish });
        } else {
          const position = { y: window.scrollY };
          const destinationY = window.scrollY + destination.getBoundingClientRect().top - (header?.offsetHeight ?? 0);
          entryTween?.kill();
          entryTween = gsap.to(position, {
            y: destinationY,
            duration: 1.85,
            ease: 'power2.inOut',
            onUpdate: () => window.scrollTo({ top: position.y, behavior: 'instant' }),
            onComplete: finish,
          });
        }
      }

      function revealForFocus(event: FocusEvent) {
        if (!destination || navigatingToHome || !(event.target instanceof HTMLElement)) return;
        if (event.target.tagName === 'H1' || !event.target.matches(':focus-visible')) return;
        if ((reveal.scrollTrigger?.progress ?? 1) >= .97) return;
        if (lenis) lenis.scrollTo(destination, { immediate: true });
        else destination.scrollIntoView({ behavior: 'instant' });
        ScrollTrigger.update();
      }

      function interruptEntry() {
        if (entryTween?.isActive()) entryTween.kill();
        navigatingToHome = false;
      }

      link.addEventListener('click', enterHome);
      window.addEventListener('wheel', interruptEntry, { passive: true });
      window.addEventListener('touchstart', interruptEntry, { passive: true });
      destination.addEventListener('focusin', revealForFocus);

      return () => {
        link.removeEventListener('click', enterHome);
        window.removeEventListener('wheel', interruptEntry);
        window.removeEventListener('touchstart', interruptEntry);
        entryTween?.kill();
        destination.removeEventListener('focusin', revealForFocus);
        link.inert = false;
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis?.destroy();
        delete section.dataset.motion;
        section.style.removeProperty('--jar-header-height');
      };
    }, section);

    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="jar-opening">
      <div ref={splash} className="jar-splash" aria-label="JAR Advisory introduction">
        <div className="jar-splash-plane jar-splash-upper" aria-hidden="true"><JarMark trace /></div>
        <div className="jar-splash-plane jar-splash-lower" aria-hidden="true"><JarMark trace /></div>
        <div className="jar-splash-copy">
          <p>From AI strategy to working systems.</p>
          <a ref={enter} href="#jar-home" className="jar-enter">Explore JAR <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div ref={home} id="jar-home" className="jar-opening-home">{children}</div>
    </div>
  );
}
