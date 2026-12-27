import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Home,
  Layers,
  MessageCircle,
  PaintRoller,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BRAND_OVERVIEWS,
  PAINT_PRODUCTS,
  getLowestPack,
  sortPaintProducts,
  type LitreSize,
  type PaintProduct,
} from '../data/paintsData';
import {
  COMPANY_INFO,
  JAIPUR_LOCALITIES,
  SERVICE_CITIES,
  SERVICES,
  type ServiceCity,
} from '../data/siteData';
import type { QuotePaintSelection } from './ProductsPage';
import { getLenis } from '../hooks/useLenis';

export type ScopeId = 'interior' | 'exterior' | 'ceiling' | 'combo';
export type SurfaceCondition = 'fresh' | 'repaint';
export type PaintTier = 'economy' | 'premium' | 'luxury' | 'specific';

const CARPET_TO_WALL_RATIO = 3.9;

const SCOPE_OPTIONS: {
  id: ScopeId;
  label: string;
  subtitle: string;
  icon: typeof PaintRoller;
}[] = [
  {
    id: 'interior',
    label: 'Interior Wall Painting',
    subtitle: 'Walls & ceilings',
    icon: PaintRoller,
  },
  {
    id: 'exterior',
    label: 'Exterior Painting',
    subtitle: 'Weather & UV shield',
    icon: Building2,
  },
  {
    id: 'ceiling',
    label: 'False Ceiling',
    subtitle: 'POP / Gypsum + cove',
    icon: Layers,
  },
  {
    id: 'combo',
    label: 'Painting + Ceiling Combo',
    subtitle: 'Full 360° makeover',
    icon: Sparkles,
  },
];

const BHK_PRESETS: { id: string; label: string; sub: string; area: number }[] = [
  { id: '1bhk', label: '1 BHK', sub: '550 sq.ft', area: 550 },
  { id: '2bhk', label: '2 BHK', sub: '850 sq.ft', area: 850 },
  { id: '3bhk', label: '3 BHK', sub: '1,250 sq.ft', area: 1250 },
  { id: '4bhk', label: '4 BHK / Villa', sub: '1,800 sq.ft', area: 1800 },
];

const TIER_RATES: Record<
  ScopeId,
  Record<'economy' | 'premium' | 'luxury', { fresh: number; repaint: number }>
> = {
  interior: {
    economy: { fresh: 21, repaint: 15 },
    premium: { fresh: 26, repaint: 20 },
    luxury: { fresh: 34, repaint: 27 },
  },
  exterior: {
    economy: { fresh: 24, repaint: 18 },
    premium: { fresh: 31, repaint: 24 },
    luxury: { fresh: 40, repaint: 32 },
  },
  ceiling: {
    economy: { fresh: 98, repaint: 85 },
    premium: { fresh: 115, repaint: 100 },
    luxury: { fresh: 138, repaint: 122 },
  },
  combo: {
    // Weighted blend computed dynamically below, stored here as fallback
    economy: { fresh: 54, repaint: 42 },
    premium: { fresh: 65, repaint: 52 },
    luxury: { fresh: 81, repaint: 67 },
  },
};

const EIGHT_DROPDOWN_BRANDS = BRAND_OVERVIEWS.filter((b) => b.inDropdown);

function useAnimatedNumber(target: number, durationMs = 420) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (diff === 0) return;

    let raf = 0;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = Math.min(1, (now - startTime) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setDisplay(next);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return display;
}

interface BucketPlanItem {
  size: LitreSize;
  count: number;
}

function computeEconomicalBucketPlan(
  requiredLitres: number,
  product?: PaintProduct | null,
  preferredPackSize?: LitreSize | null
): { items: BucketPlanItem[]; totalLitresPacked: number } {
  const litres = Math.max(1, Math.ceil(requiredLitres));
  const availableSizes = new Set(
    product?.packs.map((p) => p.size) ?? ['1L', '4L', '10L', '20L']
  );

  // If product only comes in smaller packs (e.g. 1L/2L/4L enamels or wood finishes)
  if (!availableSizes.has('20L')) {
    const fourCount = Math.floor(litres / 4);
    const rem = litres % 4;
    const items: BucketPlanItem[] = [];
    if (fourCount > 0) items.push({ size: '4L', count: fourCount });
    if (rem > 0) {
      if (rem >= 3) {
        if (items[0]) items[0].count += 1;
        else items.push({ size: '4L', count: 1 });
      } else if (rem === 2 && availableSizes.has('2L')) {
        items.push({ size: '2L', count: 1 });
      } else {
        items.push({ size: '1L', count: rem });
      }
    }
    const total = items.reduce(
      (sum, it) => sum + parseInt(it.size, 10) * it.count,
      0
    );
    return { items, totalLitresPacked: total };
  }

  // Standard 20L + 10L + 4L (+ 1L) optimization:
  let count20 = Math.floor(litres / 20);
  let rem = litres % 20;

  if (rem >= 17) {
    count20 += 1;
    rem = 0;
  }

  let count10 = 0;
  if (
    availableSizes.has('10L') &&
    ((preferredPackSize === '10L' && rem >= 9) || (rem >= 10 && rem <= 16))
  ) {
    count10 = 1;
    rem = Math.max(0, rem - 10);
  }

  let count4 = Math.floor(rem / 4);
  let rem1 = rem % 4;

  // If remainder is 3L, a 4L bucket is generally more economical than 3x1L
  if (rem1 === 3) {
    count4 += 1;
    rem1 = 0;
  }

  // If 1L isn't available and rem1 > 0, round up to one extra 4L
  if (rem1 > 0 && !availableSizes.has('1L')) {
    count4 += 1;
    rem1 = 0;
  }

  const items: BucketPlanItem[] = [];
  if (count20 > 0) items.push({ size: '20L', count: count20 });
  if (count10 > 0) items.push({ size: '10L', count: count10 });
  if (count4 > 0) items.push({ size: '4L', count: count4 });
  if (rem1 > 0) items.push({ size: '1L', count: rem1 });
  if (items.length === 0) items.push({ size: '4L', count: 1 });

  const totalLitresPacked = items.reduce(
    (sum, it) => sum + parseInt(it.size, 10) * it.count,
    0
  );
  return { items, totalLitresPacked };
}

function MiniBucketSvg({ size }: { size: LitreSize }) {
  const isBig = size === '20L' || size === '10L';
  return (
    <svg
      viewBox="0 0 28 30"
      className={isBig ? 'h-6 w-6 shrink-0' : 'h-5 w-5 shrink-0'}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="20" height="4" rx="1.5" fill="#A8432E" />
      <path
        d="M6 8 L22 8 L20.5 26 C20.4 27 17.5 27.5 14 27.5 C10.5 27.5 7.6 27 7.5 26 Z"
        fill="#FAF8F5"
      />
      <path d="M6.8 13 L21.2 13 L20.8 21 L7.2 21 Z" fill="#E8EAE0" />
      <path
        d="M6 10 C3 14, 3 20, 7 23"
        fill="none"
        stroke="#F4EDE0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function mapServiceIdToScope(serviceIds: string[]): ScopeId {
  if (serviceIds.includes('false-ceiling-designs') && serviceIds.length > 1) {
    return 'combo';
  }
  if (serviceIds.includes('false-ceiling-designs')) return 'ceiling';
  if (serviceIds.includes('exterior-painting')) return 'exterior';
  return 'interior';
}

export interface CostCalculatorProps {
  selectedCity: ServiceCity;
  initialServiceIds: string[];
  initialPhone?: string;
  initialLocality?: string;
  initialNote?: string;
  selectedPaints: QuotePaintSelection[];
  activePreloadedPaint?: QuotePaintSelection | null;
  onRemovePaint: (productId: string, size: string) => void;
  onBrowseProducts: () => void;
}

export function CostCalculator({
  selectedCity,
  initialServiceIds,
  initialPhone = '',
  initialLocality = '',
  initialNote = '',
  selectedPaints,
  activePreloadedPaint = null,
  onRemovePaint,
  onBrowseProducts,
}: CostCalculatorProps) {
  const [scope, setScope] = useState<ScopeId>(() =>
    mapServiceIdToScope(initialServiceIds)
  );
  const [areaInput, setAreaInput] = useState<string>('850');
  const [isCustomArea, setIsCustomArea] = useState<boolean>(false);
  const [surfaceCondition, setSurfaceCondition] =
    useState<SurfaceCondition>('repaint');

  // Step 04: Tier or Specific Paint
  const [paintTier, setPaintTier] = useState<PaintTier>(
    activePreloadedPaint ? 'specific' : 'premium'
  );
  const [specificBrandId, setSpecificBrandId] = useState<string>(
    activePreloadedPaint?.product.brandId ?? 'asian-paints'
  );
  const [specificProductId, setSpecificProductId] = useState<string>(
    activePreloadedPaint?.product.id ?? 'ap-royale-glitz-ultra-matt'
  );
  const [preferredPackSize, setPreferredPackSize] = useState<LitreSize | null>(
    activePreloadedPaint?.size ?? null
  );

  // Add-on specialty services (from the 9 services)
  const [extraServiceIds, setExtraServiceIds] = useState<string[]>(() =>
    initialServiceIds.filter(
      (id) =>
        id !== 'interior-painting' &&
        id !== 'exterior-painting' &&
        id !== 'false-ceiling-designs'
    )
  );

  // Modal / Inline Lead Capture state
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState(initialPhone);
  const [locality, setLocality] = useState<string>(
    initialLocality || (selectedCity === 'Jaipur' ? 'Jhotwara, Jaipur' : selectedCity)
  );
  const [notes, setNotes] = useState(initialNote);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setLocality(selectedCity === 'Jaipur' ? 'Jhotwara, Jaipur' : selectedCity);
  }, [selectedCity]);

  // Pause Lenis background scroll while booking modal is open
  useEffect(() => {
    if (showBookingModal) {
      getLenis()?.stop();
    } else {
      getLenis()?.start();
    }
    return () => {
      getLenis()?.start();
    };
  }, [showBookingModal]);

  // Sync when a user clicks "Select for Quote" from Products or Compare
  useEffect(() => {
    if (!activePreloadedPaint) return;
    setPaintTier('specific');
    setSpecificBrandId(activePreloadedPaint.product.brandId);
    setSpecificProductId(activePreloadedPaint.product.id);
    setPreferredPackSize(activePreloadedPaint.size);
    if (activePreloadedPaint.product.category === 'Exterior Painting') {
      setScope('exterior');
    } else if (activePreloadedPaint.product.category === 'Interior Painting') {
      setScope((prev) => (prev === 'exterior' ? 'interior' : prev));
    }
  }, [activePreloadedPaint]);

  // All available brands for the dropdown (8 dropdown brands + any preloaded extra brand like Birla Opus/Berger)
  const dropdownBrands = useMemo(() => {
    const exists = EIGHT_DROPDOWN_BRANDS.some((b) => b.id === specificBrandId);
    if (exists) return EIGHT_DROPDOWN_BRANDS;
    const extra = BRAND_OVERVIEWS.find((b) => b.id === specificBrandId);
    return extra ? [...EIGHT_DROPDOWN_BRANDS, extra] : EIGHT_DROPDOWN_BRANDS;
  }, [specificBrandId]);

  const brandProducts = useMemo(
    () =>
      sortPaintProducts(
        PAINT_PRODUCTS.filter((p) => p.brandId === specificBrandId),
        'price-asc'
      ),
    [specificBrandId]
  );

  const selectedSpecificProduct = useMemo(() => {
    return (
      brandProducts.find((p) => p.id === specificProductId) ??
      brandProducts[0] ??
      PAINT_PRODUCTS[0]
    );
  }, [brandProducts, specificProductId]);

  // Keep specificProductId valid when brand changes
  function handleBrandChange(newBrandId: string) {
    setSpecificBrandId(newBrandId);
    const first = PAINT_PRODUCTS.find((p) => p.brandId === newBrandId);
    if (first) {
      setSpecificProductId(first.id);
      setPreferredPackSize(
        first.packs.find((pk) => pk.size === '4L')?.size ?? first.packs[0].size
      );
    }
  }

  // Consistent 3.9x multiplier for both presets and custom input (never forces 100 while typing)
  const parsedArea = parseInt(areaInput, 10);
  const safeCarpet =
    !Number.isNaN(parsedArea) && parsedArea > 0
      ? Math.min(25000, parsedArea)
      : 0;
  const paintableWallArea = Math.round(safeCarpet * CARPET_TO_WALL_RATIO);
  const ceilingArea = safeCarpet;

  const billedAreaSqFt =
    scope === 'ceiling'
      ? ceilingArea
      : scope === 'combo'
      ? paintableWallArea + ceilingArea
      : paintableWallArea;

  // Calculate rate per sq.ft and total estimate
  const calculation = useMemo(() => {
    let wallRatePerSqFt = 20;
    let ceilingRatePerSqFt = 100;

    if (paintTier === 'specific' && selectedSpecificProduct) {
      // Derive authentic material per-litre cost from product's 4L/20L pack + coverage
      const refPack =
        selectedSpecificProduct.packs.find((p) => p.size === '20L') ??
        selectedSpecificProduct.packs.find((p) => p.size === '4L') ??
        selectedSpecificProduct.packs[0];
      const packLitres = parseInt(refPack.size, 10);
      const pricePerLitre = refPack.priceInr / packLitres;

      // Parse coverage midpoint e.g. "130 – 150 sq.ft/L" or "55 – 65 sq.ft/L"
      const nums = selectedSpecificProduct.coverageRate.match(/\d+/g);
      const covMid =
        nums && nums.length >= 2
          ? (Number(nums[0]) + Number(nums[1])) / 2
          : nums && nums.length === 1
          ? Number(nums[0])
          : 120;

      const materialPerSqFt = pricePerLitre / Math.max(12, covMid);
      const labourAndPrep =
        scope === 'exterior'
          ? surfaceCondition === 'fresh'
            ? 28
            : 21
          : surfaceCondition === 'fresh'
          ? 26
          : 19;

      wallRatePerSqFt = Math.max(
        16,
        Math.round(materialPerSqFt + labourAndPrep)
      );
      ceilingRatePerSqFt = surfaceCondition === 'fresh' ? 124 : 108;
    } else {
      const tier = paintTier === 'specific' ? 'premium' : paintTier;
      if (scope === 'ceiling') {
        ceilingRatePerSqFt = TIER_RATES.ceiling[tier][surfaceCondition];
        wallRatePerSqFt = ceilingRatePerSqFt;
      } else if (scope === 'exterior') {
        wallRatePerSqFt = TIER_RATES.exterior[tier][surfaceCondition];
      } else {
        wallRatePerSqFt = TIER_RATES.interior[tier][surfaceCondition];
        ceilingRatePerSqFt = TIER_RATES.ceiling[tier][surfaceCondition];
      }
    }

    let rawTotal = 0;
    if (scope === 'ceiling') {
      rawTotal = ceilingArea * ceilingRatePerSqFt;
    } else if (scope === 'combo') {
      // 6% combo efficiency on combined painting + false ceiling
      rawTotal = Math.round(
        (paintableWallArea * wallRatePerSqFt + ceilingArea * ceilingRatePerSqFt) *
          0.94
      );
    } else {
      rawTotal = paintableWallArea * wallRatePerSqFt;
    }

    // Add optional specialty scope allowance if user toggled extras (e.g. Waterproofing, Stencil)
    const extraAllowance = extraServiceIds.length * Math.round(safeCarpet * 4.5);
    const totalInr = Math.round((rawTotal + extraAllowance) / 100) * 100;
    const blendedRatePerSqFt = Math.round(totalInr / Math.max(1, billedAreaSqFt));

    // Litres needed (for walls/ceiling painting)
    let coveragePerLitre = scope === 'exterior' ? 60 : 128;
    if (paintTier === 'specific' && selectedSpecificProduct) {
      const nums = selectedSpecificProduct.coverageRate.match(/\d+/g);
      if (nums && nums.length >= 2) {
        coveragePerLitre = (Number(nums[0]) + Number(nums[1])) / 2;
      } else if (nums && nums.length === 1) {
        coveragePerLitre = Number(nums[0]);
      }
    }

    const paintAreaForLitres =
      scope === 'ceiling'
        ? ceilingArea
        : scope === 'combo'
        ? paintableWallArea + ceilingArea
        : paintableWallArea;
    const requiredLitres =
      safeCarpet === 0
        ? 0
        : Math.max(
            4,
            Math.ceil(paintAreaForLitres / Math.max(15, coveragePerLitre))
          );

    const bucketPlan =
      safeCarpet === 0
        ? { items: [], totalLitresPacked: 0 }
        : computeEconomicalBucketPlan(
            requiredLitres,
            paintTier === 'specific' ? selectedSpecificProduct : null,
            preferredPackSize
          );

    const estDaysMin = Math.max(
      2,
      Math.round(billedAreaSqFt / (scope === 'ceiling' ? 280 : 620))
    );
    const estDaysMax = estDaysMin + (scope === 'combo' ? 3 : 2);

    return {
      totalInr,
      blendedRatePerSqFt,
      requiredLitres,
      bucketPlan,
      estDaysLabel: `${estDaysMin}–${estDaysMax} days`,
    };
  }, [
    billedAreaSqFt,
    ceilingArea,
    extraServiceIds.length,
    paintTier,
    paintableWallArea,
    safeCarpet,
    scope,
    selectedSpecificProduct,
    surfaceCondition,
    preferredPackSize,
  ]);

  const animatedTotal = useAnimatedNumber(calculation.totalInr);
  const animatedBilledArea = useAnimatedNumber(billedAreaSqFt);
  const animatedLitres = useAnimatedNumber(calculation.requiredLitres);

  const activeScopeMeta =
    SCOPE_OPTIONS.find((s) => s.id === scope) ?? SCOPE_OPTIONS[0];
  const bucketSummaryText = calculation.bucketPlan.items
    .map((b) => `${b.count} × ${b.size} Bucket${b.count > 1 ? 's' : ''}`)
    .join(' + ');

  const paintLabelSummary =
    paintTier === 'specific' && selectedSpecificProduct
      ? `${selectedSpecificProduct.brandName} — ${selectedSpecificProduct.name}${
          preferredPackSize ? ` (Preferred ${preferredPackSize})` : ''
        }`
      : `${paintTier.charAt(0).toUpperCase() + paintTier.slice(1)} Tier`;

  function buildWhatsAppUrl() {
    const shortlist =
      selectedPaints.length > 0
        ? `%0AShortlisted Catalog Buckets: ${selectedPaints
            .map((p) => `${p.product.brandName} ${p.product.name} (${p.size})`)
            .join(', ')}`
        : '';

    const msg = `Hi VRM 360 Designs,%0AI locked an online estimate on vrm360designs.in:%0A%0A• Name: ${
      clientName || 'Homeowner'
    }%0A• Mobile: +91 ${phone}%0A• City / Locality: ${locality}%0A• Scope: ${
      activeScopeMeta.label
    }%0A• Carpet Area: ${safeCarpet} sq.ft (~${billedAreaSqFt} sq.ft billed)%0A• Surface: ${
      surfaceCondition === 'fresh' ? 'Fresh Painting' : 'Repainting'
    }%0A• Paint Selection: ${paintLabelSummary}%0A• Bucket Plan: ${bucketSummaryText}%0A• Indicative Total: ₹${calculation.totalInr.toLocaleString(
      'en-IN'
    )} (~₹${calculation.blendedRatePerSqFt}/sq.ft)${shortlist}${
      notes ? `%0A• Notes: ${notes}` : ''
    }`;

    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`;
  }

  function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  }

  const specialtyServices = SERVICES.filter((s) =>
    [
      'texture-painting',
      'waterproofing-solution',
      'house-wallpapers',
      'wall-design-painting',
      'stencil',
      'kids-room-decor',
    ].includes(s.id)
  );

  return (
    <section id="cost-calculator" className="scroll-mt-20">
      {/* Editorial Section Header */}
      <div className="reveal mb-9">
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-6 bg-[#A8432E]" />
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
            Instant Project Estimator
          </span>
        </div>
        <h1 className="font-display mt-3 text-[34px] leading-[1.1] font-semibold tracking-[-0.025em] text-[#222B23] sm:text-[46px] lg:text-[50px]">
          Know your investment{' '}
          <span className="font-editorial text-[40px] font-medium text-[#A8432E] sm:text-[52px] lg:text-[56px]">
            before
          </span>{' '}
          the first brushstroke.
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#5F675E]">
          Configure your scope, Jaipur home size, wall condition, and preferred paint
          brand for a live, itemised bucket plan and cost estimate.
        </p>
      </div>

      {/* Two-Column Architectural Layout */}
      <div className="grid items-start gap-7 lg:grid-cols-12">
        {/* LEFT PANEL: Interactive Controls */}
        <div className="reveal space-y-8 rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6 sm:p-8 md:p-10 lg:col-span-7">
          {/* STEP 01 — SCOPE OF WORK */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EAE0] text-[11px] font-bold text-[#24362C]">
                01
              </span>
              <h2 className="font-display text-base font-semibold text-[#222B23]">
                Scope of Work
              </h2>
            </div>

            <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              {SCOPE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = scope === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScope(opt.id)}
                    className={`relative flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                        : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        active
                          ? 'bg-white/15 text-[#FAF8F5]'
                          : 'bg-[#FFFFFF] text-[#24362C]'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold leading-tight">
                        {opt.label}
                      </div>
                      <div
                        className={`mt-0.5 text-[11.5px] ${
                          active ? 'text-[#FAF8F5]/80' : 'text-[#5F675E]'
                        }`}
                      >
                        {opt.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Optional Add-ons for the other services */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-medium text-[#5F675E]">
                Optional add-ons:
              </span>
              {specialtyServices.map((svc) => {
                const active = extraServiceIds.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() =>
                      setExtraServiceIds((prev) =>
                        prev.includes(svc.id)
                          ? prev.filter((x) => x !== svc.id)
                          : [...prev, svc.id]
                      )
                    }
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#24362C] bg-[#24362C] text-[#FAF8F5]'
                        : 'border-[#E5E0D8] bg-[#FAF8F5] text-[#5F675E] hover:border-[#24362C]/35 hover:text-[#222B23]'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {svc.title}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-[#E5E0D8]" />

          {/* STEP 02 — HOME SIZE & CUSTOM AREA (Consistent 3.9x multiplier) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EAE0] text-[11px] font-bold text-[#24362C]">
                  02
                </span>
                <h2 className="font-display text-base font-semibold text-[#222B23]">
                  Home Size &amp; Carpet Area
                </h2>
              </div>
              <span className="text-[11.5px] font-medium text-[#5F675E]">
                {scope === 'ceiling'
                  ? '1.0× ceiling ratio'
                  : `${CARPET_TO_WALL_RATIO}× paintable wall ratio`}
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {BHK_PRESETS.map((preset) => {
                const active = !isCustomArea && parsedArea === preset.area;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setIsCustomArea(false);
                      setAreaInput(String(preset.area));
                    }}
                    className={`rounded-2xl border px-3 py-3 text-center transition-all cursor-pointer ${
                      active
                        ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                        : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                    }`}
                  >
                    <div className="text-[13px] font-semibold">{preset.label}</div>
                    <div
                      className={`mt-0.5 text-[11px] ${
                        active ? 'text-[#FAF8F5]/80' : 'text-[#5F675E]'
                      }`}
                    >
                      {preset.sub}
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setIsCustomArea(true)}
                className={`col-span-2 sm:col-span-1 rounded-2xl border px-3 py-3 text-center transition-all cursor-pointer ${
                  isCustomArea
                    ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                    : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                }`}
              >
                <div className="flex items-center justify-center gap-1 text-[13px] font-semibold">
                  <Home className="h-3.5 w-3.5" />
                  Custom
                </div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    isCustomArea ? 'text-[#FAF8F5]/80' : 'text-[#5F675E]'
                  }`}
                >
                  Enter sq.ft
                </div>
              </button>
            </div>

            {/* Custom Carpet Area Slider + Input (Always synced) */}
            <div className="mt-4 rounded-2xl border border-[#E5E0D8] bg-[#FAF8F5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="calc-carpet-area"
                  className="text-xs font-semibold text-[#222B23]"
                >
                  {isCustomArea ? 'Custom Carpet Area (sq.ft)' : 'Carpet Area (sq.ft)'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="calc-carpet-area"
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 1200"
                    value={areaInput}
                    onChange={(e) => {
                      const digitsOnly = e.target.value.replace(/\D/g, '');
                      setIsCustomArea(true);
                      setAreaInput(digitsOnly);
                    }}
                    onBlur={() => {
                      const val = parseInt(areaInput, 10);
                      if (areaInput === '' || Number.isNaN(val) || val < 100) {
                        setAreaInput('100');
                      } else if (val > 25000) {
                        setAreaInput('25000');
                      } else {
                        setAreaInput(String(val));
                      }
                    }}
                    className="w-28 rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] px-3 py-1.5 text-right font-display text-sm font-bold text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                  />
                  <span className="text-xs font-medium text-[#5F675E]">sq.ft</span>
                </div>
              </div>

              <input
                type="range"
                min={100}
                max={4000}
                step={25}
                value={Math.min(4000, Math.max(100, safeCarpet))}
                onChange={(e) => {
                  setIsCustomArea(true);
                  setAreaInput(e.target.value);
                }}
                aria-label="Carpet Area Slider"
                className="mt-3 h-1.5 w-full cursor-pointer accent-[#A8432E]"
              />

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#5F675E]">
                <span>
                  Calculated Paintable Area:{' '}
                  <strong className="text-[#24362C]">
                    ~{paintableWallArea.toLocaleString('en-IN')} sq.ft
                  </strong>{' '}
                  ({safeCarpet} × {CARPET_TO_WALL_RATIO})
                </span>
                {scope === 'combo' && (
                  <span>
                    + Ceiling:{' '}
                    <strong className="text-[#24362C]">
                      {ceilingArea.toLocaleString('en-IN')} sq.ft
                    </strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          <hr className="border-[#E5E0D8]" />

          {/* STEP 03 — SURFACE CONDITION */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EAE0] text-[11px] font-bold text-[#24362C]">
                03
              </span>
              <h2 className="font-display text-base font-semibold text-[#222B23]">
                Surface Condition
              </h2>
            </div>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSurfaceCondition('fresh')}
                className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  surfaceCondition === 'fresh'
                    ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                    : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-semibold">Fresh Painting</span>
                  {surfaceCondition === 'fresh' && <Check className="h-4 w-4" />}
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    surfaceCondition === 'fresh'
                      ? 'text-[#FAF8F5]/85'
                      : 'text-[#5F675E]'
                  }`}
                >
                  Includes 2 coats Wall Putty + 1 Primer + 2 Finish Coats
                </p>
              </button>

              <button
                type="button"
                onClick={() => setSurfaceCondition('repaint')}
                className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  surfaceCondition === 'repaint'
                    ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                    : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-semibold">Repainting</span>
                  {surfaceCondition === 'repaint' && <Check className="h-4 w-4" />}
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    surfaceCondition === 'repaint'
                      ? 'text-[#FAF8F5]/85'
                      : 'text-[#5F675E]'
                  }`}
                >
                  Includes Wall Sanding + 1 Primer + 2 Finish Coats
                </p>
              </button>
            </div>
          </div>

          <hr className="border-[#E5E0D8]" />

          {/* STEP 04 — PAINT TIER OR EXACT CATALOGUE BUCKET */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8EAE0] text-[11px] font-bold text-[#24362C]">
                  04
                </span>
                <h2 className="font-display text-base font-semibold text-[#222B23]">
                  Paint Tier or Exact Catalogue Bucket
                </h2>
              </div>
              <button
                type="button"
                onClick={onBrowseProducts}
                className="text-xs font-semibold text-[#A8432E] hover:underline cursor-pointer"
              >
                Explore catalogue →
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
                  { id: 'economy', label: 'Economy', sub: 'Budget matte' },
                  { id: 'premium', label: 'Premium', sub: 'Washable sheen' },
                  { id: 'luxury', label: 'Luxury', sub: 'Teflon / Stain guard' },
                ] as const
              ).map((t) => {
                const active = paintTier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPaintTier(t.id)}
                    className={`rounded-2xl border px-3 py-3 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                        : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                    }`}
                  >
                    <div className="text-[13px] font-semibold">{t.label}</div>
                    <div
                      className={`mt-0.5 text-[11px] ${
                        active ? 'text-[#FAF8F5]/80' : 'text-[#5F675E]'
                      }`}
                    >
                      {t.sub}
                    </div>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setPaintTier('specific')}
                className={`flex items-center justify-between rounded-2xl border px-3 py-3 text-left transition-all cursor-pointer ${
                  paintTier === 'specific'
                    ? 'border-[#A8432E] bg-[#A8432E] text-[#FAF8F5]'
                    : 'border-[#E5E0D8] bg-[#E8EAE0]/55 text-[#222B23] hover:bg-[#E8EAE0]'
                }`}
              >
                <div>
                  <div className="text-[13px] font-semibold leading-tight">
                    Select Specific Paint
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      paintTier === 'specific'
                        ? 'text-[#FAF8F5]/80'
                        : 'text-[#5F675E]'
                    }`}
                  >
                    8 Brands
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    paintTier === 'specific' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Expandable Brand & Product Dropdowns */}
            <AnimatePresence initial={false}>
              {paintTier === 'specific' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 rounded-2xl border border-[#E5E0D8] bg-[#FAF8F5] p-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="calc-brand-select"
                          className="block text-[11.5px] font-semibold text-[#222B23]"
                        >
                          Paint Brand
                        </label>
                        <select
                          id="calc-brand-select"
                          value={specificBrandId}
                          onChange={(e) => handleBrandChange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] px-3 py-2.5 text-sm font-medium text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                        >
                          {dropdownBrands.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="calc-product-select"
                          className="block text-[11.5px] font-semibold text-[#222B23]"
                        >
                          Exact Paint Product
                        </label>
                        <select
                          id="calc-product-select"
                          value={selectedSpecificProduct?.id ?? ''}
                          onChange={(e) => {
                            setSpecificProductId(e.target.value);
                            setPreferredPackSize(null);
                          }}
                          className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] px-3 py-2.5 text-sm font-medium text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                        >
                          {brandProducts.map((p) => {
                            const lowPack = getLowestPack(p);
                            return (
                              <option key={p.id} value={p.id}>
                                {p.name} ({p.category}) — ₹
                                {lowPack.priceInr.toLocaleString('en-IN')}/{lowPack.size}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>

                    {selectedSpecificProduct && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D8] pt-3 text-xs">
                        <span className="text-[#5F675E]">
                          Finish:{' '}
                          <strong className="text-[#222B23]">
                            {selectedSpecificProduct.finish}
                          </strong>{' '}
                          · Coverage:{' '}
                          <strong className="text-[#24362C]">
                            {selectedSpecificProduct.coverageRate}
                          </strong>
                        </span>
                        {preferredPackSize && (
                          <span className="rounded-full bg-[#A8432E]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#A8432E]">
                            Pre-loaded pack: {preferredPackSize}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Any Additional Shortlisted Catalogue Paints */}
            {selectedPaints.length > 0 && (
              <div className="mt-4 space-y-2">
                <div className="text-[11px] font-semibold tracking-wider text-[#5F675E] uppercase">
                  Shortlisted Catalogue Buckets ({selectedPaints.length})
                </div>
                {selectedPaints.map((item) => (
                  <div
                    key={`${item.product.id}:${item.size}`}
                    className="flex items-center justify-between rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setPaintTier('specific');
                        setSpecificBrandId(item.product.brandId);
                        setSpecificProductId(item.product.id);
                        setPreferredPackSize(item.size);
                      }}
                      className="text-left text-xs cursor-pointer hover:text-[#A8432E]"
                    >
                      <span className="font-semibold text-[#222B23]">
                        {item.product.brandName} — {item.product.name} ({item.size})
                      </span>
                      <span className="ml-2 text-[#5F675E]">
                        Indicative ₹{item.priceInr.toLocaleString('en-IN')}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemovePaint(item.product.id, item.size)}
                      aria-label="Remove shortlisted paint"
                      className="rounded-lg p-1 text-[#5F675E] hover:bg-white hover:text-[#A8432E] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Sticky Deep Forest Green Live Estimate Card */}
        <aside className="reveal delay-1 lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-3xl border border-[#24362C] bg-[#24362C] p-7 text-[#FAF8F5] sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF8F5]/70">
                Live Architectural Estimate
              </span>
              <span className="rounded-full bg-[#A8432E] px-3 py-1 text-xs font-medium tracking-tight text-[#FAF8F5] tabular-nums">
                ~₹{calculation.blendedRatePerSqFt}/sq.ft ·{' '}
                {calculation.estDaysLabel}
              </span>
            </div>

            {/* Clean Architectural Sans-Serif INR Total */}
            <div className="mt-5 flex items-baseline">
              <span className="mr-1 font-sans text-2xl font-normal not-italic text-[#FAF8F5]/75">
                ₹
              </span>
              <span className="font-sans text-4xl font-medium not-italic tracking-[-0.03em] text-[#FAF8F5] tabular-nums md:text-5xl">
                {animatedTotal.toLocaleString('en-IN')}
              </span>
              <span className="ml-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF8F5]/55">
                indicative
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F5]/80">
              Estimated turnkey cost for{' '}
              <strong className="font-medium text-[#FAF8F5]">
                {activeScopeMeta.label}
              </strong>{' '}
              across{' '}
              <strong className="font-medium text-[#FAF8F5] tabular-nums">
                {animatedBilledArea.toLocaleString('en-IN')} sq.ft
              </strong>{' '}
              ({safeCarpet.toLocaleString('en-IN')} sq.ft carpet area).
            </p>

            {/* Key Metrics Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/12 bg-white/6 p-3.5 text-center">
              <div>
                <div className="text-[10.5px] font-medium text-[#FAF8F5]/65 uppercase">
                  Billed Area
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#FAF8F5] tabular-nums">
                  {animatedBilledArea.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-[#FAF8F5]/55">sq.ft</div>
              </div>
              <div className="border-x border-white/12">
                <div className="text-[10.5px] font-medium text-[#FAF8F5]/65 uppercase">
                  Est. Paint
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#FAF8F5] tabular-nums">
                  {animatedLitres} L
                </div>
                <div className="text-[10px] text-[#FAF8F5]/55">2 coats</div>
              </div>
              <div>
                <div className="text-[10.5px] font-medium text-[#FAF8F5]/65 uppercase">
                  Timeline
                </div>
                <div className="mt-1 font-display text-base font-bold text-[#FAF8F5]">
                  {calculation.estDaysLabel}
                </div>
                <div className="text-[10px] text-[#FAF8F5]/55">Jaipur crew</div>
              </div>
            </div>

            {/* Visual Economical SVG Bucket Breakdown */}
            <div className="mt-5 rounded-2xl border border-white/12 bg-white/5 p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#F4EDE0]/80 uppercase">
                <span>Optimized Bucket Plan</span>
                <span className="text-[#FAF8F5]/65">
                  {calculation.bucketPlan.totalLitresPacked}L total packed
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {calculation.bucketPlan.items.map((item) => (
                  <div
                    key={item.size}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#1C2B23] px-3 py-2 text-xs font-semibold text-[#FAF8F5]"
                  >
                    <MiniBucketSvg size={item.size} />
                    <span>
                      {item.count} × {item.size} Bucket{item.count > 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 border-t border-white/10 pt-2.5 text-[11.5px] text-[#FAF8F5]/75">
                <span className="text-[#FAF8F5]/55">Paint spec: </span>
                <strong className="text-[#F4EDE0]">{paintLabelSummary}</strong>
              </div>
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setShowBookingModal(true);
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#A8432E] px-6 py-4 text-[14.5px] font-semibold text-[#FAF8F5] transition-colors hover:bg-[#8E3624] active:scale-[0.99] cursor-pointer"
            >
              Lock Estimate &amp; Book Free Site Visit
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-3 text-center text-[11.5px] text-[#FAF8F5]/60">
              No obligation · Free laser measurement &amp; moisture audit in Jaipur
            </p>
          </div>
        </aside>
      </div>

      {/* SEAMLESS LEAD CAPTURE MODAL PRE-FILLED WITH ITEMIZED BREAKDOWN */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#222B23]/60 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowBookingModal(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lock-estimate-modal-title"
              data-lenis-prevent
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E5E0D8] bg-[#FFFDF8] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setShowBookingModal(false)}
                aria-label="Close booking dialog"
                className="absolute right-5 top-5 rounded-full border border-[#E5E0D8] p-2 text-[#5F675E] hover:bg-[#FAF8F5] hover:text-[#222B23] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A8432E] uppercase">
                Lock Estimate &amp; Schedule Visit
              </span>
              <h3
                id="lock-estimate-modal-title"
                className="font-display mt-1.5 text-2xl font-semibold text-[#222B23]"
              >
                Your Itemised Estimate Summary
              </h3>

              {/* Pre-filled Breakdown Card */}
              <div className="mt-4 rounded-2xl border border-[#24362C]/15 bg-[#24362C] p-4 text-xs text-[#FAF8F5]">
                <div className="flex items-baseline justify-between border-b border-white/12 pb-3">
                  <span className="text-[#FAF8F5]/75">Locked Indicative Total</span>
                  <span className="inline-flex items-baseline font-sans not-italic text-2xl font-medium tracking-[-0.03em] text-[#FAF8F5] tabular-nums">
                    <span className="mr-0.5 text-base font-normal text-[#FAF8F5]/75">
                      ₹
                    </span>
                    {calculation.totalInr.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div>
                    <span className="text-[#FAF8F5]/60">Scope:</span>{' '}
                    <strong className="text-[#FAF8F5]">{activeScopeMeta.label}</strong>
                  </div>
                  <div>
                    <span className="text-[#FAF8F5]/60">Area:</span>{' '}
                    <strong className="text-[#FAF8F5]">
                      {safeCarpet} sq.ft carpet (~{billedAreaSqFt} sq.ft)
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#FAF8F5]/60">Paint:</span>{' '}
                    <strong className="text-[#F4EDE0]">{paintLabelSummary}</strong>
                  </div>
                  <div>
                    <span className="text-[#FAF8F5]/60">Bucket Plan:</span>{' '}
                    <strong className="text-[#F4EDE0]">{bucketSummaryText}</strong>
                  </div>
                </div>
              </div>

              {submitted ? (
                <div className="mt-5 rounded-2xl border border-[#24362C]/20 bg-[#E8EAE0]/70 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#24362C]" />
                    <div>
                      <div className="font-display text-base font-semibold text-[#222B23]">
                        Estimate Locked &amp; Visit Request Received!
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5F675E]">
                        Thank you{clientName ? `, ${clientName}` : ''}. Our team
                        will call <strong>+91 {phone}</strong> to schedule your
                        site audit in <strong>{locality}</strong>.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#24362C] px-4 py-2 text-xs font-semibold text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Also send copy on WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setShowBookingModal(false)}
                          className="rounded-xl border border-[#E5E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#222B23] cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lock-name"
                        className="block text-xs font-semibold text-[#222B23]"
                      >
                        Your Name
                      </label>
                      <input
                        id="lock-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lock-phone"
                        className="block text-xs font-semibold text-[#222B23]"
                      >
                        Mobile Number (+91)
                      </label>
                      <input
                        id="lock-phone"
                        type="tel"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile"
                        className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lock-locality"
                      className="block text-xs font-semibold text-[#222B23]"
                    >
                      City / Locality
                    </label>
                    <select
                      id="lock-locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222B23] focus:border-[#A8432E] focus:outline-none"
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

                  <div>
                    <label
                      htmlFor="lock-notes"
                      className="block text-xs font-semibold text-[#222B23]"
                    >
                      Notes (optional)
                    </label>
                    <textarea
                      id="lock-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred visit timing or room details..."
                      className="mt-1.5 w-full rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222B23] focus:border-[#A8432E] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-[#A8432E]">{formError}</p>
                  )}

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#A8432E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
                    >
                      Confirm Free Site Visit
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#24362C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1a2820]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
