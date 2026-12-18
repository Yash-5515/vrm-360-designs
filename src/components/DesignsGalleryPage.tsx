import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, X } from 'lucide-react';
import {
  DESIGN_GALLERY,
  COLOUR_SWATCHES,
  type DesignGalleryItem,
} from '../data/siteData';
import { Reveal } from './MotionHelpers';
import { getLenis } from '../hooks/useLenis';

type GalleryFilter = 'All' | DesignGalleryItem['category'];

const CATEGORIES: GalleryFilter[] = [
  'All',
  'Living Room',
  'Bedroom',
  'Kids Room',
  'Textures',
  'Stencils',
  'False Ceiling & Wallpaper',
];

interface DesignsGalleryPageProps {
  onBookLook: (lookTitle: string) => void;
}

export function DesignsGalleryPage({ onBookLook }: DesignsGalleryPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<DesignGalleryItem | null>(
    null
  );

  useEffect(() => {
    if (lightboxItem) {
      getLenis()?.stop();
    } else {
      getLenis()?.start();
    }
    return () => {
      getLenis()?.start();
    };
  }, [lightboxItem]);

  const items =
    filter === 'All'
      ? DESIGN_GALLERY
      : DESIGN_GALLERY.filter((item) => item.category === filter);

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
            Design Inspiration &amp; Colour Studio
          </span>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-5xl">
            Curated rooms, shades &amp;{' '}
            <span className="font-editorial text-[40px] text-[#A8432E] sm:text-[54px]">
              finishes.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] text-[#5F675E]">
            Browse real Jaipur finishes across living rooms, bedrooms, kids spaces,
            textures, stencils, false ceilings, and designer wallpapers.
          </p>
        </Reveal>

        {/* Colour Studio Palette Bar */}
        <div className="mt-8 rounded-2xl bg-[#24362C] p-5 text-[#FFFDF8] sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.12em] text-[#F4EDE0]/75 uppercase">
                Signature 2026 Jaipur Palette
              </div>
              <div className="font-display mt-1 text-lg font-semibold">
                Warm neutrals, earthy terracotta &amp; restful sage tones
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {COLOUR_SWATCHES.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2"
                >
                  <span
                    className="h-5 w-5 rounded-md border border-white/25"
                    style={{ backgroundColor: s.hex }}
                  />
                  <div className="text-xs">
                    <div className="font-semibold text-white">{s.name}</div>
                    <div className="text-[10.5px] text-white/70">{s.finish}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#A8432E] bg-[#A8432E] text-white'
                    : 'border-[#222B23]/12 bg-[#FFFFFF] text-[#222B23] hover:border-[#A8432E]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Filtered Gallery Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const delayClass =
              idx % 3 === 1 ? 'delay-1' : idx % 3 === 2 ? 'delay-2' : '';
            return (
              <article
                key={item.id}
                className={`reveal ${delayClass} group flex flex-col overflow-hidden rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div
                  onClick={() => setLightboxItem(item)}
                  className="relative h-56 cursor-pointer overflow-hidden bg-[#EDEADF]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#FFFDF8]/92 px-3 py-1 text-[11px] font-semibold text-[#24362C]">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#222B23]">
                      {item.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-xs text-[#5F675E]">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#222B23]/15"
                        style={{ backgroundColor: item.shadeHex }}
                      />
                      <span className="font-medium text-[#222B23]">{item.shade}</span>
                      <span>·</span>
                      <span>{item.finish}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#222B23]/8 pt-3.5">
                    <span className="inline-flex items-center gap-1 text-xs text-[#5F675E]">
                      <MapPin className="h-3.5 w-3.5 text-[#A8432E]" />
                      {item.locality}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookLook(item.title)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#A8432E] hover:underline cursor-pointer"
                    >
                      Quote this look
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Design Lightbox Modal */}
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222B23]/70 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxItem(null);
            }}
          >
            <div
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5E0D8] bg-[#FFFDF8] p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close design preview"
                className="absolute right-4 top-4 z-10 rounded-full bg-[#FFFDF8]/95 p-2 text-[#222B23] shadow-sm hover:bg-[#FAF8F5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#A8432E] uppercase">
                    {lightboxItem.category} · {lightboxItem.locality}
                  </span>
                  <h2 className="font-display mt-1 text-2xl font-semibold text-[#222B23]">
                    {lightboxItem.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#5F675E]">
                    {lightboxItem.shade} · {lightboxItem.finish}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = lightboxItem.title;
                    setLightboxItem(null);
                    onBookLook(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-xs font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
                >
                  Quote this look
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
