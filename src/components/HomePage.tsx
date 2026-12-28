import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  ReceiptText,
  Sparkles,
  Star,
  CheckCircle2,
  Palette,
  MapPin,
  Clock,
  Building2,
  Phone,
  Pause,
  Play,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  COLOUR_SWATCHES,
  COMPANY_INFO,
  JAIPUR_LOCALITIES,
  PROCESS_STEPS,
  REVIEWS,
  SERVICE_CITIES,
  SERVICES,
  TRUST_PROMISES,
  type PageView,
  type ServiceCity,
} from '../data/siteData';
import { Reveal } from './MotionHelpers';
import { StatsBand } from './StatsBand';
import { getLenis } from '../hooks/useLenis';

interface HomePageProps {
  selectedCity: ServiceCity;
  onNavigate: (page: PageView) => void;
  onSelectService: (serviceId: string) => void;
  onOpenQuoteWithLead: (phone?: string, locality?: string) => void;
}

export function HomePage({
  selectedCity,
  onNavigate,
  onSelectService,
  onOpenQuoteWithLead,
}: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(() => !prefersReduced);

  const [activeSwatchId, setActiveSwatchId] = useState<string>('baked-clay');
  const activeSwatch =
    COLOUR_SWATCHES.find((s) => s.id === activeSwatchId) ?? COLOUR_SWATCHES[2];

  const [leadPhone, setLeadPhone] = useState('');
  const [leadLocality, setLeadLocality] = useState<string>(
    selectedCity === 'Jaipur' ? 'Jhotwara, Jaipur' : selectedCity
  );
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadError, setLeadError] = useState('');

  useEffect(() => {
    setLeadLocality(selectedCity === 'Jaipur' ? 'Jhotwara, Jaipur' : selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.readyState >= 3) {
      setIsVideoReady(true);
    }
    if (prefersReduced) {
      vid.pause();
      setIsVideoPlaying(false);
    }
  }, [prefersReduced]);

  function toggleHeroVideo() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsVideoPlaying(true);
    } else {
      vid.pause();
      setIsVideoPlaying(false);
    }
  }

  function handleLeadSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = leadPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setLeadError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLeadError('');
    setLeadSubmitted(true);
  }

  return (
    <div>
      {/* 1. HERO 01 · HOME PAINTING (Exact Figma Split Layout) */}
      <section className="bg-[#FAF8F5] py-10 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#A8432E]" />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                Professional Home Painting &amp; Interiors
              </span>
            </div>

            <h1 className="font-display mt-5 text-[42px] leading-[1.05] font-semibold tracking-[-0.025em] text-[#222B23] sm:text-[54px] lg:text-[58px]">
              A fresh coat.
              <br />
              A whole new
              <br />
              <span className="font-editorial text-[48px] font-medium text-[#A8432E] sm:text-[60px] lg:text-[64px]">
                feeling.
              </span>
            </h1>

            <p className="mt-5 max-w-[445px] text-[15.5px] leading-[1.65] text-[#5F675E]">
              From a single wall to your whole home in Jaipur. Get expert colour advice,
              transparent paint rates, a clear quote, and a crew that treats your place
              like their own.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenQuoteWithLead()}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#A8432E] px-6 py-3.5 text-[14px] font-semibold text-white shadow-sm transition-all hover:bg-[#8E3624] active:scale-[0.98] cursor-pointer"
              >
                Get a free quote
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#what-we-do"
                className="inline-flex items-center justify-center rounded-xl border border-[#222B23]/25 bg-transparent px-6 py-3.5 text-[14px] font-semibold text-[#222B23] transition-colors hover:border-[#222B23] hover:bg-[#FFFDF8]"
              >
                Explore services
              </a>
            </div>

            <div className="mt-5 flex items-center gap-2 text-[13px] font-medium text-[#5F675E]">
              <Check className="h-4 w-4 text-[#A8432E]" />
              <span>No-obligation quote · Jaipur site visits</span>
            </div>
          </motion.div>

          {/* Right Brand Video Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-[#1E2022] shadow-lg shadow-[#222B23]/8 lg:min-h-[420px]">
              {/* Poster visual underneath until first video frame is ready */}
              <img
                src="./images/hero-living.png"
                alt="VRM 360 Designs Jaipur interior craftsmanship"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <video
                ref={videoRef}
                src="./hero-video.mp4"
                poster="./images/hero-living.png"
                autoPlay={!prefersReduced}
                loop
                muted
                playsInline
                preload="auto"
                onCanPlay={() => setIsVideoReady(true)}
                onLoadedData={() => setIsVideoReady(true)}
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                className={`relative z-10 h-full w-full scale-[1.06] object-cover object-[50%_25%] transition-opacity duration-700 ${
                  isVideoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Subtle bottom scrim for badge legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />

              {/* Bottom-left Studio Pill */}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('about');
                  if (!el) return;
                  const lenis = getLenis();
                  if (lenis) {
                    lenis.scrollTo(el, { offset: -80, duration: 1.2 });
                  } else {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="absolute bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#FFFDF8]/92 px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#222B23] uppercase shadow-md backdrop-blur-md transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A8432E] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A8432E]" />
                </span>
                <span>VRM 360 Studio · Jaipur</span>
              </button>

              {/* Bottom-right Play / Pause Control */}
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={isVideoPlaying ? 'Pause brand video' : 'Play brand video'}
                title={isVideoPlaying ? 'Pause video' : 'Play video'}
                className="absolute bottom-4 right-4 z-30 rounded-full bg-[#1E2022]/60 p-2 text-white backdrop-blur-md transition-colors hover:bg-[#1E2022]/85 cursor-pointer"
              >
                {isVideoPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 fill-current" />
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST STRIP (Exact Figma 3-Column Sage Band) */}
      <section className="border-y border-[#222B23]/6 bg-[#E8EAE0] py-5">
        <div className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
          {TRUST_PROMISES.map((item) => (
            <div key={item.title} className="flex items-center gap-3.5 sm:justify-center lg:justify-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFDF8] text-[#24362C] shadow-xs">
                {item.icon === 'shield' && <ShieldCheck className="h-4.5 w-4.5" />}
                {item.icon === 'receipt' && <ReceiptText className="h-4.5 w-4.5" />}
                {item.icon === 'sparkles' && <Sparkles className="h-4.5 w-4.5" />}
              </div>
              <div>
                <div className="text-[13.5px] font-semibold text-[#222B23]">
                  {item.title}
                </div>
                <div className="text-[12.5px] text-[#5F675E]">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT WE DO — A FINISH FOR EVERY SURFACE (All 9 Services 3x3 Grid) */}
      <section id="what-we-do" className="bg-[#FFFDF8] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                  What We Do
                </span>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-4xl">
                  A finish for every surface.
                </h2>
              </div>
              <p className="max-w-md text-[14.5px] text-[#5F675E]">
                Indoor refreshes, outdoor protection, textures, false ceilings, and
                everything in between.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={Math.min(idx * 0.04, 0.24)}>
                <article
                  onClick={() => onSelectService(svc.id)}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#A8432E]/30 hover:shadow-lg hover:shadow-[#222B23]/6"
                >
                  <div className="relative h-48 overflow-hidden bg-[#EDEADF]">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-[#FFFDF8]/92 px-2.5 py-1 text-[11px] font-semibold text-[#222B23] backdrop-blur-xs">
                      {svc.indicativeRate}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-[12px] font-semibold text-[#A8432E]">
                            {svc.number}
                          </span>
                          <h3 className="font-display text-[19px] font-semibold text-[#222B23]">
                            {svc.title}
                          </h3>
                        </div>
                        <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[#A8432E] transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F675E]">
                        {svc.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#222B23]/6 pt-3 text-[12px] font-medium text-[#24362C]">
                      <span>Explore details</span>
                      <span className="text-[#A8432E] group-hover:underline">
                        View &amp; estimate →
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE COLOUR STUDIO — INTERACTIVE FOREST GREEN BAND */}
      <section id="colour-studio" className="bg-[#24362C] py-16 text-[#FFFDF8] sm:py-20">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
          {/* Left Interactive Preview Card */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/25">
              <img
                src="./images/colour-studio.png"
                alt="Curated paint colour swatches and brush"
                className="aspect-[606/444] w-full object-cover"
              />
              {/* Subtle live tint preview overlay */}
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-500 mix-blend-multiply"
                style={{ backgroundColor: activeSwatch.roomTint }}
              />
              {/* Live selected shade preview pill */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#24362C]/90 px-4 py-3 backdrop-blur-md border border-white/15">
                <div className="flex items-center gap-3">
                  <span
                    className="h-8 w-8 rounded-lg border border-white/30 shadow-inner transition-colors duration-300"
                    style={{ backgroundColor: activeSwatch.hex }}
                  />
                  <div>
                    <div className="text-[11px] font-medium tracking-wider text-[#F4EDE0]/75 uppercase">
                      {activeSwatch.code} · {activeSwatch.finish}
                    </div>
                    <div className="text-[14.5px] font-semibold text-[#FFFDF8]">
                      {activeSwatch.name}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF8]/12 px-3 py-1 text-[11.5px] font-medium text-[#F4EDE0]">
                  <Palette className="h-3.5 w-3.5" />
                  Live Shade Preview
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Controls */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#F4EDE0]/75 uppercase">
              The Colour Studio
            </span>
            <h2 className="font-display mt-3 text-[36px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#FFFDF8] sm:text-[44px]">
              Find a colour that
              <br />
              <span className="font-editorial text-[42px] font-medium text-[#F4EDE0] sm:text-[50px]">
                feels like you.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#FFFDF8]/80">
              {activeSwatch.moodNote}
            </p>
            <p className="mt-2 text-[13px] text-[#F4EDE0]/70">
              <strong className="font-semibold text-[#F4EDE0]">Pairs well with:</strong>{' '}
              {activeSwatch.pairWith}
            </p>

            {/* 5 Interactive Swatches */}
            <div className="mt-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {COLOUR_SWATCHES.map((swatch) => {
                  const isActive = swatch.id === activeSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setActiveSwatchId(swatch.id)}
                      aria-label={`Select shade ${swatch.name}`}
                      aria-pressed={isActive}
                      className={`group flex flex-col items-center gap-1.5 rounded-xl p-1.5 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white/12 ring-2 ring-[#F4EDE0]'
                          : 'hover:bg-white/8'
                      }`}
                    >
                      <span
                        className="h-8 w-12 rounded-md border border-white/20 shadow-sm transition-transform group-hover:scale-105"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span
                        className={`text-[11px] font-medium ${
                          isActive ? 'text-[#FFFDF8]' : 'text-[#FFFDF8]/70'
                        }`}
                      >
                        {swatch.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[12.5px] text-[#FFFDF8]/65">
                Click any shade above to preview tint &amp; pairings · Warm neutrals,
                earthy accents &amp; soft greens
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('designs')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#F4EDE0] px-6 py-3.5 text-[14px] font-semibold text-[#24362C] transition-all hover:bg-white active:scale-[0.98] cursor-pointer"
              >
                Explore the colour studio
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="text-[13.5px] font-medium text-[#F4EDE0]/85 underline-offset-4 hover:text-white hover:underline cursor-pointer"
              >
                Check bucket rates →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. HOW IT WORKS — EXACT FIGMA 3-STEP HORIZONTAL FLOW */}
      <section className="bg-[#FFFDF8] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
              How It Works
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-4xl">
              From first visit to final coat.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.08}>
                <div className="border-t border-[#222B23]/12 pt-5">
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-[#A8432E] uppercase">
                    {step.step}
                  </span>
                  <h3 className="font-display mt-2.5 text-[20px] font-semibold text-[#222B23]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#5F675E]">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5b. PROJECT & CLIENT STATS BAND */}
      <StatsBand />

      {/* 6. VERIFIED CLIENT REVIEWS BAND */}
      <section className="border-t border-[#222B23]/6 bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                  Jaipur Homeowners Speak
                </span>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-4xl">
                  Rated{' '}
                  <span className="font-editorial text-[36px] text-[#A8432E] sm:text-[42px]">
                    5.0 ★
                  </span>{' '}
                  across Jaipur.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#A8432E] hover:underline cursor-pointer"
              >
                Read all verified reviews
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-5 shadow-xs transition-shadow hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-[#A8432E]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-[#5F675E]">
                        {rev.date}
                      </span>
                    </div>
                    <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#222B23]/90">
                      “{rev.quote}”
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[#222B23]/8 pt-3.5">
                    <div className="text-[14px] font-semibold text-[#222B23]">
                      {rev.name}
                    </div>
                    <div className="text-[12px] text-[#5F675E]">
                      {rev.locality} · {rev.service}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ABOUT US — EMBEDDED ON MAIN PAGE SCROLL */}
      <section
        id="about"
        className="scroll-mt-[72px] border-t border-[#222B23]/6 bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Story, Address, Hours, GSTIN */}
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-6 bg-[#A8432E]" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                  About VRM 360 Designs
                </span>
              </div>

              <h2 className="font-display mt-3 text-[32px] leading-[1.12] font-semibold tracking-[-0.02em] text-[#222B23] sm:text-[38px]">
                Built on craftsmanship, transparency, and{' '}
                <span className="font-editorial text-[38px] font-medium text-[#A8432E] sm:text-[44px]">
                  360° execution.
                </span>
              </h2>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#5F675E]">
                Based in Jhotwara, Jaipur, <strong>VRM 360 Designs</strong> brings
                complete transparency to residential and commercial painting, textures,
                waterproofing, false ceilings, and wallpapers. We pair direct brand
                material pricing across India’s top 10 paint manufacturers with trained
                in-house applicators and daily site supervision.
              </p>

              {/* Verified Jaipur Office Card */}
              <div className="mt-6 grid gap-4 rounded-2xl border border-[#E5E0D8] bg-[#FAF8F5] p-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
                  <div>
                    <div className="text-[11px] font-semibold tracking-wider text-[#222B23] uppercase">
                      Jaipur Office Address
                    </div>
                    <div className="mt-1 text-[12.5px] leading-relaxed text-[#5F675E]">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-wider text-[#222B23] uppercase">
                        Working Hours
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-[#5F675E]">
                        {COMPANY_INFO.hours}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
                    <div>
                      <div className="text-[11px] font-semibold tracking-wider text-[#222B23] uppercase">
                        Registered GSTIN
                      </div>
                      <div className="mt-0.5 font-mono text-[12.5px] font-semibold text-[#24362C]">
                        {COMPANY_INFO.gstin}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteWithLead()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#8E3624] cursor-pointer"
                >
                  Open cost estimator
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:+${COMPANY_INFO.whatsappNumber}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FFFDF8] px-4 py-3 text-[13.5px] font-semibold text-[#222B23] transition-colors hover:border-[#222B23]/30"
                >
                  <Phone className="h-4 w-4 text-[#A8432E]" />
                  Call Office
                </a>
              </div>
            </Reveal>

            {/* Right Column: Circular VRM Emblem + 3 Leadership Team Cards */}
            <Reveal delay={0.15} className="space-y-4 lg:col-span-7">
              {/* Circular Emblem Card */}
              <div className="flex flex-col items-center gap-5 rounded-3xl border border-[#E5E0D8] bg-[#FAF8F5] p-6 sm:flex-row">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-[#E5E0D8] bg-[#FFFFFF] p-2.5 shadow-xs">
                  <img
                    src="./VRM%20logo.png"
                    alt="VRM 360 Designs Circular Emblem"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                    Jhotwara Head Office · Jaipur
                  </div>
                  <h3 className="font-display mt-1 text-xl font-semibold text-[#222B23]">
                    VRM 360 Designs
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5F675E]">
                    Wall painting, artisanal textures, waterproofing, POP/gypsum false
                    ceilings &amp; 360° residential makeovers across Jaipur.
                  </p>
                </div>
              </div>

              {/* Leadership Team Cards (2x2 Grid) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_INFO.team.map((member) => (
                  <article
                    key={member.name}
                    className={`flex flex-col justify-between rounded-2xl border p-4.5 ${
                      member.isLead
                        ? 'border-[#A8432E]/25 bg-[#FAF8F5]'
                        : 'border-[#E5E0D8] bg-[#FAF8F5]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-xs font-semibold ${
                            member.isLead
                              ? 'bg-[#A8432E] text-[#FAF8F5]'
                              : 'bg-[#24362C] text-[#F4EDE0]'
                          }`}
                        >
                          {member.initials}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display text-[15px] leading-snug font-semibold text-[#222B23]">
                            {member.name}
                          </h4>
                          <div className="mt-0.5 text-[11.5px] font-semibold text-[#A8432E]">
                            {member.role}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-[12.5px] leading-relaxed text-[#5F675E]">
                        {member.bio}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. LET'S GET STARTED — EXACT FIGMA PAINTER BANNER + EMBEDDED LEAD CARD */}
      <section className="bg-[#EDEADF] py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#E4DEC9] shadow-lg shadow-[#222B23]/8">
              {/* Painter Image Background */}
              <img
                src="./images/hero-painter.png"
                alt="VRM 360 Designs painter rolling sage green paint"
                className="h-[300px] w-full object-cover object-right sm:h-[420px] lg:h-[510px]"
              />

              {/* Subtle gradient only on desktop left so form card pops cleanly */}
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#EDEADF]/45 via-transparent to-transparent lg:block" />

              {/* Floating White Form Card */}
              <div className="relative z-10 m-4 rounded-2xl bg-[#FFFFFF] p-6 shadow-xl shadow-[#222B23]/10 sm:p-8 lg:absolute lg:left-9 lg:top-1/2 lg:m-0 lg:w-[460px] lg:-translate-y-1/2">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                  Let’s Get Started
                </span>
                <h2 className="font-display mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#222B23] sm:text-[32px]">
                  Ready for a refresh?
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F675E]">
                  Share your details and we’ll call to schedule a free Jaipur home
                  visit.
                </p>

                {leadSubmitted ? (
                  <div className="mt-5 rounded-xl border border-[#24362C]/15 bg-[#E8EAE0]/60 p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#24362C]" />
                      <div>
                        <div className="text-sm font-semibold text-[#222B23]">
                          Visit request received for {leadLocality}!
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#5F675E]">
                          Our team will call <strong>+91 {leadPhone}</strong> within 30
                          minutes (9 AM – 9 PM).
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenQuoteWithLead(leadPhone, leadLocality)}
                            className="rounded-lg bg-[#24362C] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            Continue to full estimator →
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setLeadSubmitted(false);
                              setLeadPhone('');
                            }}
                            className="rounded-lg border border-[#222B23]/20 px-3 py-1.5 text-xs font-medium text-[#222B23] cursor-pointer"
                          >
                            Edit details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="mt-5 space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="home-lead-phone"
                          className="block text-[12px] font-semibold text-[#222B23]"
                        >
                          Mobile number
                        </label>
                        <div className="mt-1.5 flex items-center rounded-xl border border-[#222B23]/18 bg-[#FFFDF8] px-3 py-2.5 focus-within:border-[#A8432E]">
                          <span className="mr-1.5 text-[13px] font-medium text-[#5F675E]">
                            +91
                          </span>
                          <input
                            id="home-lead-phone"
                            type="tel"
                            maxLength={10}
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            placeholder="Enter number"
                            className="w-full bg-transparent text-[13.5px] text-[#222B23] placeholder:text-[#5F675E]/60 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="home-lead-locality"
                          className="block text-[12px] font-semibold text-[#222B23]"
                        >
                          City / Locality
                        </label>
                        <select
                          id="home-lead-locality"
                          value={leadLocality}
                          onChange={(e) => setLeadLocality(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#222B23]/18 bg-[#FFFDF8] px-3 py-2.5 text-[13.5px] text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                        >
                          <optgroup label="Service Cities">
                            {SERVICE_CITIES.map((city) => (
                              <option key={city} value={city}>
                                {city}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Jaipur Localities">
                            {JAIPUR_LOCALITIES.map((loc) => (
                              <option key={loc} value={`${loc}, Jaipur`}>
                                {loc}, Jaipur
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>

                    {leadError && (
                      <p className="text-xs font-medium text-[#A8432E]">{leadError}</p>
                    )}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#8E3624] cursor-pointer"
                    >
                      Request a free visit
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <div className="flex items-center justify-between text-[11.5px] text-[#5F675E]">
                      <span>No obligation to book a painting project.</span>
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hi VRM 360 Designs, I would like to book a free painting site visit in ${leadLocality}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-[#24362C] hover:text-[#A8432E]"
                      >
                        WhatsApp →
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
