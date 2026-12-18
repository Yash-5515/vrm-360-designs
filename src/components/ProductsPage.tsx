import { useCallback, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Check,
  GitCompareArrows,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_OVERVIEWS,
  LITRE_FILTERS,
  PAINT_PRODUCTS,
  getLowestPack,
  sortPaintProducts,
  type BrandKey,
  type LitreSize,
  type PaintProduct,
  type PaintSortMode,
} from '../data/paintsData';
import { PaintBucketVisual } from './PaintBucketVisual';
import { Reveal } from './MotionHelpers';

export interface QuotePaintSelection {
  product: PaintProduct;
  size: LitreSize;
  priceInr: number;
  coverageSqFt: string;
}

interface ProductsPageProps {
  selectedBrand: BrandKey;
  selectedForQuoteIds: string[];
  onSelectBrand: (brand: BrandKey) => void;
  onSelectProductForQuote: (selection: QuotePaintSelection) => void;
  onOpenCompare: () => void;
  onOpenQuote: () => void;
}

export function ProductsPage({
  selectedBrand,
  selectedForQuoteIds,
  onSelectBrand,
  onSelectProductForQuote,
  onOpenCompare,
  onOpenQuote,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [sortMode, setSortMode] = useState<PaintSortMode>('price-asc');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, LitreSize>>({});

  const activeBrandMeta =
    selectedBrand === 'top-10'
      ? null
      : BRAND_OVERVIEWS.find((b) => b.id === selectedBrand) ?? null;

  const brandProducts = useMemo(() => {
    if (selectedBrand === 'top-10') return [];
    return PAINT_PRODUCTS.filter((p) => p.brandId === selectedBrand);
  }, [selectedBrand]);

  const categories = useMemo(() => {
    const set = new Set(brandProducts.map((p) => p.category));
    return ['All', ...Array.from(set)];
  }, [brandProducts]);

  const getActivePack = useCallback(
    (product: PaintProduct) => {
      const chosen = selectedSizes[product.id];
      const matched = product.packs.find((pk) => pk.size === chosen);
      if (matched) return matched;
      return getLowestPack(product);
    },
    [selectedSizes]
  );

  const filteredProducts = useMemo(() => {
    const filtered = brandProducts.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q);
      return catOk && qOk;
    });
    return sortPaintProducts(filtered, sortMode, (p) => getActivePack(p).priceInr);
  }, [brandProducts, categoryFilter, searchQuery, sortMode, getActivePack]);

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                Transparent Paint Rate &amp; Product Explorer
              </span>
              <h1 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-5xl">
                {selectedBrand === 'top-10'
                  ? 'Top 10 Paint Brands.'
                  : `${activeBrandMeta?.name ?? ''} Catalogue.`}
              </h1>
              <p className="mt-2.5 max-w-2xl text-[15px] text-[#5F675E]">
                {selectedBrand === 'top-10'
                  ? 'Compare India’s top 10 architectural paint brands we apply in Jaipur. Click any brand to check 1L to 20L bucket rates and add paints straight to your quote.'
                  : activeBrandMeta?.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {selectedBrand !== 'top-10' && (
                <div className="relative inline-flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#A8432E]" />
                  <select
                    aria-label="Sort paint products"
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as PaintSortMode)}
                    className="rounded-xl border border-[#222B23]/15 bg-[#FFFFFF] py-2.5 pl-8 pr-4 text-[13px] font-semibold text-[#222B23] transition-colors hover:border-[#A8432E]/50 focus:border-[#A8432E] focus:outline-none cursor-pointer"
                  >
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A–Z</option>
                  </select>
                </div>
              )}

              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex items-center gap-2 rounded-xl border border-[#24362C]/25 bg-[#FFFDF8] px-4 py-2.5 text-[13.5px] font-semibold text-[#24362C] transition-colors hover:bg-[#E8EAE0]/50 cursor-pointer"
              >
                <GitCompareArrows className="h-4 w-4 text-[#A8432E]" />
                Compare Paints
              </button>
              {selectedForQuoteIds.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-xs hover:bg-[#8E3624] cursor-pointer"
                >
                  Quote ({selectedForQuoteIds.length} selected)
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Brand Switcher Strip */}
        <div className="mt-7 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setSearchQuery('');
              onSelectBrand('top-10');
            }}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              selectedBrand === 'top-10'
                ? 'border-[#24362C] bg-[#24362C] text-white'
                : 'border-[#222B23]/12 bg-[#FFFFFF] text-[#222B23] hover:border-[#A8432E]/40'
            }`}
          >
            Top 10 Brands
          </button>
          {BRAND_OVERVIEWS.map((brand) => {
            const active = selectedBrand === brand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => {
                  setCategoryFilter('All');
                  setSearchQuery('');
                  onSelectBrand(brand.id);
                }}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-[#A8432E] bg-[#A8432E] text-white'
                    : 'border-[#222B23]/12 bg-[#FFFFFF] text-[#222B23] hover:border-[#A8432E]/40'
                }`}
              >
                {brand.name}
              </button>
            );
          })}
        </div>

        {/* VIEW 1: TOP 10 BRANDS OVERVIEW */}
        {selectedBrand === 'top-10' ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {BRAND_OVERVIEWS.map((brand, idx) => {
              const brandItems = sortPaintProducts(
                PAINT_PRODUCTS.filter((p) => p.brandId === brand.id),
                'price-asc'
              );
              const count = brandItems.length;
              const startingPack = brandItems[0]
                ? getLowestPack(brandItems[0])
                : null;
              return (
                <Reveal key={brand.id} delay={Math.min(idx * 0.03, 0.25)}>
                  <article
                    onClick={() => onSelectBrand(brand.id)}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8432E]/35 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="h-3 w-8 rounded-full"
                          style={{ backgroundColor: brand.accentHex }}
                        />
                        <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#5F675E]">
                          #{idx + 1}
                        </span>
                      </div>
                      <h2 className="font-display mt-4 text-xl font-semibold text-[#222B23]">
                        {brand.name}
                      </h2>
                      <div className="mt-0.5 text-[11px] font-medium text-[#A8432E]">
                        {brand.origin}
                      </div>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#5F675E]">
                        {brand.strengths}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#222B23]/8 pt-3.5">
                      <div className="text-[11px] text-[#5F675E]">
                        Flagship: <strong className="text-[#222B23]">{brand.flagship}</strong>
                      </div>
                      {startingPack && (
                        <div className="mt-1 text-[11px] font-medium text-[#24362C]">
                          Starts at{' '}
                          <strong className="text-[#A8432E]">
                            ₹{startingPack.priceInr.toLocaleString('en-IN')}
                          </strong>{' '}
                          ({startingPack.size})
                        </div>
                      )}
                      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#24362C] group-hover:text-[#A8432E]">
                        <span>View {count} products &amp; rates</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          /* VIEW 2–9: BRAND-SPECIFIC PRODUCT GRID */
          <div className="mt-8">
            {/* Search + Category Filter Bar */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-[#24362C] text-white'
                        : 'bg-[#FAF8F5] text-[#222B23] hover:bg-[#E8EAE0]/70'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F675E]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paint name or finish..."
                  className="w-full rounded-xl border border-[#222B23]/15 bg-[#FAF8F5] py-2 pl-9 pr-3 text-xs text-[#222B23] placeholder:text-[#5F675E]/70 focus:border-[#A8432E] focus:outline-none"
                />
              </div>
            </div>

            {/* Notice Banner */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#E8EAE0]/70 px-4 py-2.5 text-xs text-[#24362C]">
              <span className="flex items-center gap-1.5 font-medium">
                <Sparkles className="h-3.5 w-3.5 text-[#A8432E]" />
                Showing {filteredProducts.length} {activeBrandMeta?.name} product
                {filteredProducts.length === 1 ? '' : 's'}. Click{' '}
                <strong>1L | 2L | 4L | 10L | 20L</strong> on any card to check pack
                rates &amp; coverage.
              </span>
              <span className="text-[#5F675E]">
                Rates shown are <strong>Indicative Price (₹ INR)</strong> · Base white/light
                tints
              </span>
            </div>

            {/* Product Cards Grid */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, idx) => {
                const activePack = getActivePack(product);
                const quoteKey = `${product.id}:${activePack.size}`;
                const isSelected = selectedForQuoteIds.includes(quoteKey);
                const delayClass =
                  idx % 4 === 1
                    ? 'delay-1'
                    : idx % 4 === 2
                    ? 'delay-2'
                    : idx % 4 === 3
                    ? 'delay-3'
                    : '';

                return (
                  <article
                    key={product.id}
                    className={`reveal ${delayClass} group flex flex-col justify-between rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A8432E]/30 hover:shadow-md`}
                  >
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        {/* 1. Paint Bucket Visual + Category Tag */}
                        <div className="relative">
                          <PaintBucketVisual
                            image={product.image}
                            name={product.name}
                            brandName={product.brandName}
                            accent={product.bucketAccent}
                          />
                          <span className="mt-2 inline-block rounded-full bg-[#E8EAE0]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#24362C]">
                            {product.category}
                          </span>
                        </div>

                        {/* 2. Product Name & Finish */}
                        <div className="min-h-[68px]">
                          <h3 className="font-display mt-2 line-clamp-2 text-[17px] leading-snug font-semibold text-[#222B23]">
                            {product.name}
                          </h3>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#5F675E]">
                            {product.finish}
                          </p>
                        </div>
                      </div>

                      <div>
                        {/* 3. Interactive Litre Pills (1L | 2L | 4L | 10L | 20L) */}
                        <div className="mt-3">
                          <div className="text-[10.5px] font-semibold tracking-wider text-[#5F675E] uppercase">
                            Pack Size
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {LITRE_FILTERS.map((size) => {
                              const pack = product.packs.find((pk) => pk.size === size);
                              const isPackActive = activePack.size === size;
                              return (
                                <button
                                  key={size}
                                  type="button"
                                  disabled={!pack}
                                  onClick={() =>
                                    pack &&
                                    setSelectedSizes((prev) => ({
                                      ...prev,
                                      [product.id]: size,
                                    }))
                                  }
                                  title={
                                    pack
                                      ? `${size} — ₹${pack.priceInr.toLocaleString('en-IN')}`
                                      : `${size} not available for this product`
                                  }
                                  className={`rounded-lg px-2.5 py-1 text-[11.5px] font-semibold transition-all ${
                                    !pack
                                      ? 'cursor-not-allowed bg-[#FAF8F5] text-[#5F675E]/35 line-through'
                                      : isPackActive
                                      ? 'cursor-pointer bg-[#A8432E] text-white shadow-xs'
                                      : 'cursor-pointer border border-[#222B23]/12 bg-[#FAF8F5] text-[#222B23] hover:border-[#A8432E]/50'
                                  }`}
                                >
                                  {size}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Dynamic Indicative Price & Coverage Box */}
                        <div className="mt-3.5 rounded-xl bg-[#FAF8F5] p-3">
                          <div className="flex items-baseline justify-between">
                            <span className="text-[11px] font-medium text-[#5F675E]">
                              Indicative Price ({activePack.size})
                            </span>
                            <span className="font-display text-lg font-bold text-[#222B23]">
                              ₹{activePack.priceInr.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[11.5px] text-[#5F675E]">
                            <span>Est. Coverage</span>
                            <span className="font-semibold text-[#24362C]">
                              {activePack.coverageSqFt}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 4. Select for Quote Button */}
                    <button
                      type="button"
                      onClick={() =>
                        onSelectProductForQuote({
                          product,
                          size: activePack.size,
                          priceInr: activePack.priceInr,
                          coverageSqFt: activePack.coverageSqFt,
                        })
                      }
                      className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#24362C] text-white'
                          : 'border border-[#A8432E] bg-transparent text-[#A8432E] hover:bg-[#A8432E] hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4" />
                          Selected · Open Estimator
                        </>
                      ) : (
                        <>
                          Select for Quote ({activePack.size})
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
