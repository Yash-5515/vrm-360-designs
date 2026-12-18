import { useEffect } from 'react';

export function useScrollReveal(deps: unknown[] = []) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const markVisible = (el: Element) => {
      el.classList.add('active', 'in');
    };

    if (prefersReduced) {
      document.querySelectorAll('.reveal').forEach(markVisible);
      return;
    }

    const isMobile = window.innerWidth <= 768;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      isMobile
        ? { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
        : { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    const observeNewReveals = () => {
      const elements = document.querySelectorAll('.reveal:not(.active)');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Immediately reveal elements already visible or scrolled past above viewport
        if (rect.top < window.innerHeight * 0.92 && rect.height > 0) {
          markVisible(el);
        } else {
          observer.observe(el);
        }
      });
    };

    observeNewReveals();

    // Watch DOM mutations so filtered cards (Products, Designs, Compare) animate cleanly
    const mutationObserver = new MutationObserver(() => {
      observeNewReveals();
    });
    const rootEl = document.getElementById('root') ?? document.body;
    mutationObserver.observe(rootEl, { childList: true, subtree: true });

    // 3000ms safety fallback so nothing stays hidden on fast jumps
    const fallbackTimer = window.setTimeout(() => {
      document.querySelectorAll('.reveal:not(.active)').forEach(markVisible);
    }, 3000);

    return () => {
      window.clearTimeout(fallbackTimer);
      mutationObserver.disconnect();
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
