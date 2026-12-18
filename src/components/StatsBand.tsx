import { useEffect, useRef, useState } from 'react';
import { SITE_STATS } from '../data/siteData';

function StatCounter({
  target,
  suffix,
  label,
  delayMs = 0,
}: {
  target: number;
  suffix: string;
  label: string;
  delayMs?: number;
}) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      hasAnimatedRef.current = true;
      setCount(target);
      return;
    }

    const el = cardRef.current;
    if (!el) return;

    let rafId = 0;
    let delayTimer = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      delayTimer = window.setTimeout(() => {
        const start = performance.now();
        const duration = 1100;

        function tick(now: number) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(target * eased));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        }
        rafId = requestAnimationFrame(tick);
      }, delayMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    // Safety fallback so stats never stay at 0
    const fallbackTimer = window.setTimeout(() => {
      runAnimation();
    }, 2800);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, delayMs]);

  return (
    <div
      ref={cardRef}
      className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] px-6 py-7 text-center sm:py-8"
    >
      <div className="font-sans text-4xl font-medium not-italic tracking-[-0.03em] text-[#222B23] tabular-nums sm:text-5xl">
        {count.toLocaleString('en-IN')}
        {suffix && <span className="text-[#A8432E]">{suffix}</span>}
      </div>
      <div className="mt-2 text-[12px] font-semibold tracking-[0.14em] text-[#5F675E] uppercase">
        {label}
      </div>
    </div>
  );
}

interface StatsBandProps {
  variant?: 'band' | 'inline';
}

export function StatsBand({ variant = 'band' }: StatsBandProps) {
  const grid = (
    <div className="reveal grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
      {SITE_STATS.map((stat, idx) => (
        <StatCounter
          key={stat.id}
          target={stat.value}
          suffix={stat.suffix}
          label={stat.label}
          delayMs={idx * 90}
        />
      ))}
    </div>
  );

  if (variant === 'inline') {
    return <div className="mt-8">{grid}</div>;
  }

  return (
    <section className="border-t border-[#222B23]/6 bg-[#FAF8F5] py-12 sm:py-14">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">{grid}</div>
    </section>
  );
}
