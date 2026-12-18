import { useState } from 'react';
import { ArrowRight, Plus, Trash2, Check } from 'lucide-react';
import {
  LITRE_FILTERS,
  PAINT_PRODUCTS,
  PAINT_PRODUCTS_BY_PRICE,
  getLowestPack,
  type LitreSize,
  type PaintProduct,
} from '../data/paintsData';
import type { QuotePaintSelection } from './ProductsPage';
import { PaintBucketVisual } from './PaintBucketVisual';
import { Reveal } from './MotionHelpers';

interface ComparePaintsPageProps {
  onSendSelectedToQuote: (items: QuotePaintSelection[]) => void;
}

export function ComparePaintsPage({
  onSendSelectedToQuote,
}: ComparePaintsPageProps) {
  const [compareIds, setCompareIds] = useState<string[]>([
    'ap-royale-glitz-ultra-matt',
    'dulux-velvet-touch-diamond-glo',
    'nippon-spotless-nxt',
  ]);
  const [litreView, setLitreView] = useState<LitreSize>('4L');

  const selectedProducts = compareIds
    .map((id) => PAINT_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is PaintProduct => Boolean(p));

  function updateSlot(slotIdx: number, productId: string) {
    setCompareIds((prev) => prev.map((id, i) => (i === slotIdx ? productId : id)));
  }

  function addThirdSlot() {
    if (compareIds.length >= 3) return;
    const candidate =
      PAINT_PRODUCTS.find((p) => !compareIds.includes(p.id))?.id ??
      PAINT_PRODUCTS[0].id;
    setCompareIds((prev) => [...prev, candidate]);
  }

  function removeSlot(idx: number) {
    if (compareIds.length <= 2) return;
    setCompareIds((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleGetQuote() {
    const selections: QuotePaintSelection[] = selectedProducts.map((product) => {
      const pack =
        product.packs.find((pk) => pk.size === litreView) ??
        product.packs.find((pk) => pk.size === '4L') ??
        product.packs[0];
      return {
        product,
        size: pack.size,
        priceInr: pack.priceInr,
        coverageSqFt: pack.coverageSqFt,
      };
    });
    onSendSelectedToQuote(selections);
  }

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                Side-by-Side Comparison Tool
              </span>
              <h1 className="font-display mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#222B23] sm:text-5xl">
                Compare Paints{' '}
                <span className="font-editorial text-[40px] text-[#A8432E] sm:text-[54px]">
                  transparently.
                </span>
              </h1>
              <p className="mt-2.5 max-w-2xl text-[15px] text-[#5F675E]">
                Compare 2 or 3 paints across any brand on finish, washability, sq.ft/L
                coverage, valid pack sizes (1L–20L), and indicative Jaipur rates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {compareIds.length < 3 && (
                <button
                  type="button"
                  onClick={addThirdSlot}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#222B23]/20 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#222B23] hover:border-[#A8432E] cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#A8432E]" />
                  Add 3rd paint
                </button>
              )}
              <button
                type="button"
                onClick={handleGetQuote}
                className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#8E3624] cursor-pointer"
              >
                Get Quote for Selected
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Litre Selector Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#222B23]/8 bg-[#FFFFFF] p-4">
          <div className="text-xs font-semibold text-[#222B23]">
            Compare Indicative Price for Pack Size:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LITRE_FILTERS.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setLitreView(sz)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  litreView === sz
                    ? 'bg-[#A8432E] text-white'
                    : 'bg-[#FAF8F5] text-[#222B23] hover:bg-[#E8EAE0]'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Selector Cards */}
        <div
          className={`mt-6 grid gap-5 ${
            selectedProducts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {selectedProducts.map((product, idx) => {
            const pack = product.packs.find((pk) => pk.size === litreView);
            return (
              <div
                key={`${idx}-${product.id}`}
                className={`reveal ${
                  idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''
                } flex flex-col justify-between rounded-2xl border border-[#222B23]/10 bg-[#FFFFFF] p-5 shadow-xs`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wider text-[#A8432E] uppercase">
                      Paint {idx + 1}
                    </span>
                    {compareIds.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeSlot(idx)}
                        className="inline-flex items-center gap-1 text-xs text-[#5F675E] hover:text-[#A8432E] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    )}
                  </div>

                  <select
                    aria-label={`Select Paint ${idx + 1}`}
                    value={product.id}
                    onChange={(e) => updateSlot(idx, e.target.value)}
                    className="mt-2 w-full truncate rounded-xl border border-[#222B23]/18 bg-[#FAF8F5] px-3 py-2.5 text-sm font-medium text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                  >
                    {PAINT_PRODUCTS_BY_PRICE.map((p) => {
                      const lowPack = getLowestPack(p);
                      return (
                        <option key={p.id} value={p.id}>
                          {p.brandName} — {p.name} ({p.category}) · ₹
                          {lowPack.priceInr.toLocaleString('en-IN')}/{lowPack.size}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <div className="mt-4">
                    <PaintBucketVisual
                      image={product.image}
                      name={product.name}
                      brandName={product.brandName}
                      accent={product.bucketAccent}
                    />
                  </div>

                  <div className="mt-3 text-center">
                    <div className="text-xs font-semibold text-[#A8432E]">
                      {product.brandName}
                    </div>
                    <h2 className="font-display min-h-[28px] text-lg font-semibold text-[#222B23]">
                      {product.name}
                    </h2>
                    <div className="mt-2 inline-flex items-baseline gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2">
                      <span className="text-xs text-[#5F675E]">
                        {litreView} Indicative Price:
                      </span>
                      <span className="font-display text-lg font-bold text-[#24362C]">
                        {pack ? `₹${pack.priceInr.toLocaleString('en-IN')}` : 'N/A in this size'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div
          data-lenis-prevent
          className="reveal mt-8 overflow-x-auto rounded-2xl border border-[#222B23]/10 bg-[#FFFFFF] shadow-xs"
        >
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#222B23]/10 bg-[#24362C] text-[#FFFDF8]">
                <th className="w-48 px-5 py-4 text-xs font-semibold tracking-wider uppercase">
                  Specification
                </th>
                {selectedProducts.map((p, idx) => (
                  <th key={`${idx}-${p.id}`} className="px-5 py-4 font-display text-base font-semibold">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222B23]/8">
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Brand
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5 font-medium text-[#A8432E]">
                    {p.brandName}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Category
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5">
                    <span className="rounded-full bg-[#E8EAE0] px-2.5 py-0.5 text-xs font-semibold text-[#24362C]">
                      {p.category}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Finish
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5 text-[#222B23]">
                    {p.finish}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Washability
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5 text-[#222B23]">
                    {p.washability}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Coverage (sq.ft/L)
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5 font-medium text-[#24362C]">
                    {p.coverageRate}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Available Sizes (1L–20L)
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {p.packs.map((pk) => (
                        <span
                          key={pk.size}
                          className="rounded-md border border-[#222B23]/12 bg-[#FAF8F5] px-2 py-0.5 text-xs font-semibold"
                        >
                          {pk.size}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Indicative Price ({litreView})
                </td>
                {selectedProducts.map((p, idx) => {
                  const pack = p.packs.find((pk) => pk.size === litreView);
                  return (
                    <td key={idx} className="px-5 py-3.5 font-display text-base font-bold text-[#222B23]">
                      {pack ? (
                        <div>
                          ₹{pack.priceInr.toLocaleString('en-IN')}
                          <span className="block text-[11px] font-normal text-[#5F675E]">
                            Covers {pack.coverageSqFt}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs font-normal text-[#5F675E]">
                          Available in {p.packs.map((x) => x.size).join(', ')}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="bg-[#FAF8F5]/70 px-5 py-3.5 font-semibold text-[#222B23]">
                  Best Use Case
                </td>
                {selectedProducts.map((p, idx) => (
                  <td key={idx} className="px-5 py-3.5 text-[13px] leading-relaxed text-[#5F675E]">
                    {p.bestUseCase}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#E8EAE0] px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#24362C]">
            <Check className="h-4 w-4 text-[#A8432E]" />
            <span>
              Ready to include these paints in an itemised room-by-room Jaipur quote?
            </span>
          </div>
          <button
            type="button"
            onClick={handleGetQuote}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A8432E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
          >
            Get Quote for Selected
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
