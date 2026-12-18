import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return activeLenis;
}

interface UseLenisOptions {
  onScroll?: (scrollY: number) => void;
}

export function useLenis({ onScroll }: UseLenisOptions = {}) {
  const onScrollRef = useRef(onScroll);
  onScrollRef.current = onScroll;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      syncTouch: false, // Equivalent to smoothTouch: false in Lenis v1; keeps native 60/120fps touch scrolling
    });

    activeLenis = lenis;
    (window as unknown as Record<string, unknown>).lenis = lenis;

    const scrollHandler = (instance: Lenis) => {
      document.documentElement.style.setProperty(
        '--lenis-scroll',
        `${instance.scroll}px`
      );
      onScrollRef.current?.(instance.scroll);
    };

    lenis.on('scroll', scrollHandler);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation for internal a[href^="#"] links
    function handleAnchorClick(e: MouseEvent) {
      if (e.defaultPrevented) return;
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      const section = document.getElementById(targetId);
      if (!section) return;

      e.preventDefault();
      if (prefersReduced) {
        section.scrollIntoView({ behavior: 'auto' });
      } else {
        lenis.scrollTo(section, { offset: -80, duration: 1.2 });
      }
    }

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.off('scroll', scrollHandler);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      const w = window as unknown as Record<string, unknown>;
      if (w.lenis === lenis) {
        delete w.lenis;
      }
    };
  }, []);
}
