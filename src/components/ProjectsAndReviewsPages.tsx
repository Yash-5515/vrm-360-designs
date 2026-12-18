import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Play,
  Star,
  Youtube,
  CheckCircle2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PROJECTS,
  REVIEWS,
  YOUTUBE_VIDEOS,
} from '../data/siteData';
import { Reveal } from './MotionHelpers';
import { StatsBand } from './StatsBand';

interface ProjectsPageProps {
  onOpenQuote: () => void;
}

export function ProjectsPage({ onOpenQuote }: ProjectsPageProps) {
  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
            Jaipur Portfolio &amp; Video Tours
          </span>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-5xl">
            Completed homes across{' '}
            <span className="font-editorial text-[40px] text-[#A8432E] sm:text-[54px]">
              Jaipur.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] text-[#5F675E]">
            Real residential makeovers across Vaishali Nagar, Jhotwara, Mansarovar, and
            Malviya Nagar—complete with transparent product lists and walkthroughs.
          </p>
        </Reveal>

        <StatsBand variant="inline" />

        {/* Completed Projects Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((proj) => (
            <Reveal key={proj.id}>
              <article className="overflow-hidden rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] shadow-xs transition-all hover:shadow-md">
                <div className="relative h-64 overflow-hidden bg-[#EDEADF]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#24362C]/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                    <MapPin className="h-3.5 w-3.5 text-[#F4EDE0]" />
                    {proj.locality}
                  </span>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-[#A8432E]">
                    {proj.scope}
                  </div>
                  <h2 className="font-display mt-1 text-xl font-semibold text-[#222B23]">
                    {proj.title}
                  </h2>

                  <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-[#FAF8F5] p-3 text-xs">
                    <div>
                      <span className="block text-[#5F675E]">Area</span>
                      <span className="font-semibold text-[#222B23]">{proj.areaSqFt}</span>
                    </div>
                    <div>
                      <span className="block text-[#5F675E]">Duration</span>
                      <span className="font-semibold text-[#222B23]">{proj.duration}</span>
                    </div>
                    <div>
                      <span className="block text-[#5F675E]">Paints</span>
                      <span className="line-clamp-1 font-semibold text-[#222B23]">
                        {proj.paintsUsed}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 flex items-start gap-2 text-[13.5px] text-[#24362C]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A8432E]" />
                    <span>{proj.highlight}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* @VRM360DESIGNS YouTube Walkthrough Showcase */}
        <section className="mt-16 rounded-3xl bg-[#24362C] p-6 text-[#FFFDF8] sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F4EDE0]">
                <Youtube className="h-4 w-4 text-[#F4EDE0]" />
                {COMPANY_INFO.youtubeHandle}
              </div>
              <h2 className="font-display mt-3 text-2xl font-semibold sm:text-3xl">
                Watch real Jaipur walkthroughs &amp; time-lapses
              </h2>
            </div>
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F4EDE0] px-4 py-2.5 text-xs font-semibold text-[#24362C] hover:bg-white"
            >
              Visit YouTube Channel
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {YOUTUBE_VIDEOS.map((vid) => (
              <a
                key={vid.id}
                href={COMPANY_INFO.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border border-white/12 bg-white/6 transition-colors hover:bg-white/10"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#A8432E] text-white shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-semibold text-[#F4EDE0]/80 uppercase">
                    {vid.tag} · {vid.views}
                  </div>
                  <h3 className="font-display mt-1 text-[15px] font-semibold leading-snug text-white">
                    {vid.title}
                  </h3>
                  <div className="mt-2 text-xs text-white/65">{vid.locality}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
            <p className="text-sm text-[#FFFDF8]/75">
              Want a similar finish for your home? Book a free laser measurement visit.
            </p>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ReviewsPage({ onOpenQuote }: { onOpenQuote: () => void }) {
  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[#E8EAE0] p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                Verified Google Reviews
              </span>
              <h1 className="font-display mt-2 text-3xl font-semibold text-[#222B23] sm:text-4xl">
                Trusted by Jaipur families
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#5F675E]">
                Every review comes from verified residential painting, waterproofing,
                false ceiling, and interior projects completed by our Jhotwara team.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-[#FFFDF8] px-6 py-4 shadow-xs">
              <div className="font-display text-4xl font-bold text-[#222B23]">5.0</div>
              <div>
                <div className="flex text-[#A8432E]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-xs font-medium text-[#5F675E]">
                  Google Rating · Jaipur
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {REVIEWS.map((rev) => (
            <Reveal key={rev.id}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-6 shadow-xs">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#A8432E]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#E8EAE0] px-3 py-1 text-[11px] font-semibold text-[#24362C]">
                      {rev.verifiedTag}
                    </span>
                  </div>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#222B23]">
                    “{rev.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#222B23]/8 pt-4">
                  <div>
                    <div className="text-[15px] font-semibold text-[#222B23]">
                      {rev.name}
                    </div>
                    <div className="text-xs text-[#5F675E]">
                      {rev.locality} · {rev.service}
                    </div>
                  </div>
                  <span className="text-xs text-[#5F675E]">{rev.date}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
          >
            Book your free Jaipur home visit
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
