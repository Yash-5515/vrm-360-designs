import { ArrowRight, CheckCircle2, Clock, IndianRupee, Layers } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { Reveal } from './MotionHelpers';
import { getLenis } from '../hooks/useLenis';

interface ServicesPageProps {
  selectedServiceId: string | null;
  onSelectService: (id: string) => void;
  onQuoteService: (serviceId: string) => void;
}

export function ServicesPage({
  selectedServiceId,
  onSelectService,
  onQuoteService,
}: ServicesPageProps) {
  const active =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <Reveal>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
            VRM 360 Designs · 9 Specialized Services
          </span>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-5xl">
            Every wall, ceiling &amp;{' '}
            <span className="font-editorial text-[40px] text-[#A8432E] sm:text-[54px]">
              surface covered.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5F675E]">
            Explore our 9 turnkey painting, waterproofing, ceiling, and decor services
            across Jaipur—backed by moisture audits, itemised quotes, and dedicated crews.
          </p>
        </Reveal>

        {/* 9 Service Selector Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICES.map((svc) => {
            const isSelected = svc.id === active.id;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => onSelectService(svc.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#24362C] bg-[#24362C] text-[#FFFDF8] shadow-xs'
                    : 'border-[#222B23]/12 bg-[#FFFFFF] text-[#222B23] hover:border-[#A8432E]/40'
                }`}
              >
                <span
                  className={`text-[11px] font-semibold ${
                    isSelected ? 'text-[#F4EDE0]' : 'text-[#A8432E]'
                  }`}
                >
                  {svc.number}
                </span>
                <span>{svc.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Service Showcase Card */}
        <div className="mt-8 grid items-stretch gap-8 overflow-hidden rounded-3xl border border-[#222B23]/10 bg-[#FFFFFF] p-5 shadow-sm sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl bg-[#EDEADF]">
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-[#A8432E]/10 px-3 py-1 text-xs font-semibold text-[#A8432E]">
                  Service {active.number}
                </span>
                <span className="text-xs font-medium text-[#5F675E]">
                  Jaipur Residential &amp; Commercial
                </span>
              </div>

              <h2 className="font-display mt-3 text-3xl font-semibold text-[#222B23]">
                {active.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5F675E]">
                {active.fullDesc}
              </p>

              {/* Key Metrics */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5F675E] uppercase">
                    <IndianRupee className="h-3.5 w-3.5 text-[#A8432E]" />
                    Indicative Rate
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#222B23]">
                    {active.indicativeRate}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5F675E] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#A8432E]" />
                    Typical Timeline
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#222B23]">
                    {active.duration}
                  </div>
                </div>
                <div className="rounded-xl bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5F675E] uppercase">
                    <Layers className="h-3.5 w-3.5 text-[#A8432E]" />
                    Recommended
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#222B23]">
                    {active.recommendedFinish}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-[13.5px] text-[#222B23]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24362C]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#222B23]/10 pt-5">
              <button
                type="button"
                onClick={() => onQuoteService(active.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8E3624] cursor-pointer"
              >
                Get quote for {active.title}
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-[#5F675E]">
                Free laser measurement &amp; moisture check in Jaipur
              </span>
            </div>
          </div>
        </div>

        {/* Full 9-Service Quick Matrix */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, idx) => {
            const delayClass =
              idx % 3 === 1 ? 'delay-1' : idx % 3 === 2 ? 'delay-2' : '';
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => {
                  onSelectService(svc.id);
                  const lenis = getLenis();
                  if (lenis) {
                    lenis.scrollTo(0, { duration: 0.9 });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`reveal ${delayClass} flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                  svc.id === active.id
                    ? 'border-[#A8432E] bg-[#FFFDF8] shadow-sm'
                    : 'border-[#222B23]/8 bg-[#FFFFFF] hover:border-[#222B23]/25'
                }`}
              >
              <div>
                <div className="text-xs font-semibold text-[#A8432E]">
                  {svc.number} · {svc.indicativeRate}
                </div>
                <div className="font-display mt-1 text-lg font-semibold text-[#222B23]">
                  {svc.title}
                </div>
                <p className="mt-1 text-[13px] text-[#5F675E]">{svc.shortDesc}</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#A8432E]" />
            </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
