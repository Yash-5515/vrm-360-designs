import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, type ServiceCity } from '../data/siteData';
import type { QuotePaintSelection } from './ProductsPage';
import { CostCalculator } from './CostCalculator';

interface QuotePageProps {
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

export function QuotePage({
  selectedCity,
  initialServiceIds,
  initialPhone = '',
  initialLocality = '',
  initialNote = '',
  selectedPaints,
  activePreloadedPaint = null,
  onRemovePaint,
  onBrowseProducts,
}: QuotePageProps) {
  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <CostCalculator
          selectedCity={selectedCity}
          initialServiceIds={initialServiceIds}
          initialPhone={initialPhone}
          initialLocality={initialLocality}
          initialNote={initialNote}
          selectedPaints={selectedPaints}
          activePreloadedPaint={activePreloadedPaint}
          onRemovePaint={onRemovePaint}
          onBrowseProducts={onBrowseProducts}
        />

        {/* Jhotwara Office & Transparency Strip */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] p-5 sm:grid-cols-3 sm:p-6">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
            <div>
              <div className="text-xs font-semibold text-[#222B23] uppercase">
                Jaipur Studio
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5F675E]">
                {COMPANY_INFO.address}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
            <div>
              <div className="text-xs font-semibold text-[#222B23] uppercase">
                Site Visit Hours
              </div>
              <p className="mt-1 text-xs text-[#5F675E]">{COMPANY_INFO.hours}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#A8432E]" />
            <div>
              <div className="text-xs font-semibold text-[#222B23] uppercase">
                GST &amp; Itemised Billing
              </div>
              <p className="mt-1 text-xs text-[#5F675E]">
                GSTIN:{' '}
                <span className="font-mono font-semibold text-[#24362C]">
                  {COMPANY_INFO.gstin}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
