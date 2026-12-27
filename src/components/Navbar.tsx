import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  X,
  ArrowRight,
  GitCompareArrows,
  Check,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SERVICE_CITIES,
  SERVICES,
  type PageView,
  type ServiceCity,
} from '../data/siteData';
import type { BrandKey } from '../data/paintsData';
import { getLenis } from '../hooks/useLenis';

export const PRODUCT_DROPDOWN_ITEMS: {
  key: BrandKey;
  label: string;
  highlighted?: boolean;
}[] = [
  { key: 'top-10', label: 'Top 10 Brands' },
  { key: 'asian-paints', label: 'Asian Paints' },
  { key: 'jsw-paint', label: 'JSW Paint' },
  { key: 'dulux-paint', label: 'Dulux Paint' },
  { key: 'nerolac-paint', label: 'Nerolac Paint' },
  { key: 'shalimar-paint', label: 'Shalimar Paint' },
  { key: 'sherwin-williams', label: 'Sherwin Williams Paint' },
  { key: 'nippon-paint', label: 'Nippon Paint' },
  { key: 'british-paint', label: 'British Paint' },
];

interface NavbarProps {
  currentPage: PageView;
  isAboutInView?: boolean;
  isScrolled?: boolean;
  selectedCity: ServiceCity;
  selectedBrand: BrandKey;
  selectedServiceId: string | null;
  onSelectCity: (city: ServiceCity) => void;
  onNavigate: (page: PageView) => void;
  onScrollToAbout: () => void;
  onSelectService: (serviceId: string) => void;
  onSelectBrand: (brand: BrandKey) => void;
  onOpenCompare: () => void;
  onOpenQuote: () => void;
}

export function Navbar({
  currentPage,
  isAboutInView = false,
  isScrolled = false,
  selectedCity,
  selectedBrand,
  selectedServiceId,
  onSelectCity,
  onNavigate,
  onScrollToAbout,
  onSelectService,
  onSelectBrand,
  onOpenCompare,
  onOpenQuote,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<
    'services' | 'products' | 'city' | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<
    'services' | 'products' | 'city' | null
  >(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      getLenis()?.stop();
    } else {
      getLenis()?.start();
    }
    return () => {
      getLenis()?.start();
    };
  }, [mobileOpen]);

  const linkClass = (active: boolean) =>
    `inline-flex items-center gap-1 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
      active
        ? 'text-[#A8432E]'
        : 'text-[#222B23]/85 hover:text-[#A8432E]'
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-md ${
        isScrolled
          ? 'border-[#222B23]/12 bg-[#FFFDF8]/98 shadow-sm shadow-[#222B23]/6'
          : 'border-[#222B23]/8 bg-[#FFFDF8]/95'
      }`}
    >
      <div className="mx-auto flex min-h-[72px] md:min-h-[80px] max-w-[1320px] items-center justify-between gap-4 px-5 py-2 sm:px-8 lg:px-12">
        {/* Brand Wordmark + Uploaded VRM Logo */}
        <button
          type="button"
          onClick={() => {
            setOpenDropdown(null);
            onNavigate('home');
          }}
          className="flex shrink-0 items-center gap-3 text-left cursor-pointer group"
        >
          <img
            src="./vrm-logo.png"
            alt="VRM 360 Designs logo"
            className="h-12 w-12 md:h-14 md:w-14 shrink-0 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-none">
            <span className="font-display block text-[17px] font-bold tracking-[0.04em] text-[#222B23]">
              VRM 360 DESIGNS
            </span>
            <span className="mt-0.5 block text-[10px] font-medium tracking-[0.14em] text-[#5F675E] uppercase">
              Jaipur · 360° Interiors
            </span>
          </div>
        </button>

        {/* Desktop 7-Link Nav */}
        <nav className="hidden items-center gap-6 xl:gap-7 lg:flex" aria-label="Main navigation">
          {/* 1. Home */}
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onNavigate('home');
            }}
            className={linkClass(currentPage === 'home' && !isAboutInView)}
          >
            Home
          </button>

          {/* 2. Services Dropdown (9 Services) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown('services')}
              aria-expanded={openDropdown === 'services'}
              className={linkClass(currentPage === 'services')}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#A8432E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3"
                >
                  <div
                    data-lenis-prevent
                    className="max-h-[75vh] overflow-y-auto rounded-2xl border border-[#222B23]/10 bg-[#FFFDF8] p-4 shadow-xl shadow-[#222B23]/8"
                  >
                    <div className="mb-2.5 flex items-center justify-between border-b border-[#222B23]/8 px-2 pb-2">
                      <span className="text-[11px] font-semibold tracking-[0.12em] text-[#A8432E] uppercase">
                        All 9 Painting &amp; Interior Services
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onNavigate('services');
                        }}
                        className="text-xs font-medium text-[#24362C] hover:text-[#A8432E] cursor-pointer"
                      >
                        View all →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICES.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            onSelectService(svc.id);
                          }}
                          className={`flex items-start gap-2.5 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                            currentPage === 'services' && selectedServiceId === svc.id
                              ? 'bg-[#E8EAE0]/70 text-[#222B23]'
                              : 'hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <span className="mt-0.5 text-[11px] font-semibold text-[#A8432E]">
                            {svc.number}
                          </span>
                          <div>
                            <div className="text-[13px] font-semibold text-[#222B23]">
                              {svc.title}
                            </div>
                            <div className="line-clamp-1 text-[11.5px] text-[#5F675E]">
                              {svc.indicativeRate}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Designs */}
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onNavigate('designs');
            }}
            className={linkClass(currentPage === 'designs')}
          >
            Designs
          </button>

          {/* 4. Projects */}
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onNavigate('projects');
            }}
            className={linkClass(currentPage === 'projects')}
          >
            Projects
          </button>

          {/* 5. Reviews */}
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onNavigate('reviews');
            }}
            className={linkClass(currentPage === 'reviews')}
          >
            Reviews
          </button>

          {/* 6. Products Dropdown (Exact 10 Options) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('products')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown('products')}
              aria-expanded={openDropdown === 'products'}
              className={linkClass(
                currentPage === 'products' || currentPage === 'compare'
              )}
            >
              Products
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'products' ? 'rotate-180 text-[#A8432E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'products' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-50 w-[265px] -translate-x-1/2 pt-3"
                >
                  <div
                    data-lenis-prevent
                    className="max-h-[75vh] overflow-y-auto rounded-2xl border border-[#222B23]/10 bg-[#FFFDF8] p-2.5 shadow-xl shadow-[#222B23]/8"
                  >
                    <div className="mb-1.5 px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-[#5F675E] uppercase">
                      Paint Rate Explorer
                    </div>
                    <div className="space-y-0.5">
                      {PRODUCT_DROPDOWN_ITEMS.map((item, idx) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            onSelectBrand(item.key);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                            currentPage === 'products' && selectedBrand === item.key
                              ? 'bg-[#E8EAE0]/75 font-semibold text-[#24362C]'
                              : 'text-[#222B23] hover:bg-[#FAF8F5] hover:text-[#A8432E]'
                          }`}
                        >
                          <span>{item.label}</span>
                          {idx === 0 && (
                            <span className="rounded-full bg-[#E8EAE0] px-2 py-0.5 text-[10px] font-semibold text-[#24362C]">
                              All
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* 10th Option: Compare Paints Highlighted */}
                    <div className="mt-2 border-t border-[#222B23]/10 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenCompare();
                        }}
                        className="flex w-full items-center justify-between rounded-xl bg-[#24362C] px-3 py-2.5 text-left text-[13px] font-semibold text-[#FFFDF8] transition-colors hover:bg-[#1a2921] cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <GitCompareArrows className="h-4 w-4 text-[#F4EDE0]" />
                          Compare Paints
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#F4EDE0]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 7. About Us (Smooth scroll to #about on main page) */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              setOpenDropdown(null);
              onScrollToAbout();
            }}
            className={linkClass(currentPage === 'home' && isAboutInView)}
          >
            About Us
          </a>
        </nav>

        {/* Right Side: Interactive City Pill Dropdown + Terracotta CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'city' ? null : 'city'))
              }
              aria-expanded={openDropdown === 'city'}
              aria-label={`Select service city, currently ${selectedCity}`}
              className={`inline-flex items-center gap-1.5 rounded-full border bg-[#FAF8F5] px-3 py-1.5 text-[13px] font-medium text-[#222B23] transition-colors cursor-pointer ${
                openDropdown === 'city'
                  ? 'border-[#A8432E] text-[#A8432E]'
                  : 'border-[#222B23]/12 hover:border-[#A8432E]/40'
              }`}
            >
              <MapPin className="h-3.5 w-3.5 text-[#A8432E]" />
              <span>{selectedCity}</span>
              <ChevronDown
                className={`h-3 w-3 text-[#5F675E] transition-transform duration-200 ${
                  openDropdown === 'city' ? 'rotate-180 text-[#A8432E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'city' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-full z-50 w-[210px] pt-2.5"
                >
                  <div
                    data-lenis-prevent
                    className="max-h-[70vh] overflow-y-auto rounded-2xl border border-[#222B23]/10 bg-[#FFFDF8] p-2 shadow-xl shadow-[#222B23]/8"
                  >
                    <div className="mb-1 px-3 py-1 text-[10.5px] font-semibold tracking-[0.12em] text-[#5F675E] uppercase">
                      Select Service City
                    </div>
                    <div className="space-y-0.5">
                      {SERVICE_CITIES.map((city) => {
                        const active = selectedCity === city;
                        return (
                          <button
                            key={city}
                            type="button"
                            onClick={() => {
                              onSelectCity(city);
                              setOpenDropdown(null);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#E8EAE0]/80 font-semibold text-[#24362C]'
                                : 'text-[#222B23] hover:bg-[#FAF8F5] hover:text-[#A8432E]'
                            }`}
                          >
                            <span>{city}</span>
                            {active && <Check className="h-3.5 w-3.5 text-[#A8432E]" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={onOpenQuote}
            className="rounded-lg bg-[#A8432E] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#8E3624] active:scale-[0.98] cursor-pointer"
          >
            Get a free quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(true);
              setMobileAccordion('city');
            }}
            aria-label={`Select city, currently ${selectedCity}`}
            className="inline-flex items-center gap-1 rounded-full border border-[#222B23]/12 bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#24362C] cursor-pointer"
          >
            <MapPin className="h-3 w-3 text-[#A8432E]" />
            <span>{selectedCity}</span>
            <ChevronDown className="h-3 w-3 text-[#5F675E]" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg border border-[#222B23]/15 p-2 text-[#222B23] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#222B23]/10 bg-[#FFFDF8] lg:hidden"
          >
            <div
              data-lenis-prevent
              className="max-h-[80vh] space-y-1 overflow-y-auto px-5 py-4"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('home');
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
              >
                Home
              </button>

              {/* Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((a) => (a === 'services' ? null : 'services'))
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
                >
                  <span>Services (9)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'services' && (
                  <div className="mt-1 space-y-1 pl-4">
                    {SERVICES.map((svc) => (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          onSelectService(svc.id);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] text-[#222B23] hover:bg-[#FAF8F5]"
                      >
                        <span className="text-[11px] font-semibold text-[#A8432E]">
                          {svc.number}
                        </span>
                        <span>{svc.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('designs');
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
              >
                Designs
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('projects');
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
              >
                Projects
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('reviews');
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
              >
                Reviews
              </button>

              {/* Products Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((a) => (a === 'products' ? null : 'products'))
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
                >
                  <span>Products (10)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'products' && (
                  <div className="mt-1 space-y-1 pl-4">
                    {PRODUCT_DROPDOWN_ITEMS.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          onSelectBrand(item.key);
                        }}
                        className="block w-full rounded-lg px-3 py-2 text-left text-[13px] text-[#222B23] hover:bg-[#FAF8F5]"
                      >
                        {item.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenCompare();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg bg-[#24362C] px-3 py-2 text-left text-[13px] font-semibold text-white"
                    >
                      <GitCompareArrows className="h-3.5 w-3.5" />
                      Compare Paints
                    </button>
                  </div>
                )}
              </div>

              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onScrollToAbout();
                }}
                className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
              >
                About Us
              </a>

              {/* Service City Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((a) => (a === 'city' ? null : 'city'))
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#222B23] hover:bg-[#FAF8F5]"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#A8432E]" />
                    City: {selectedCity}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'city' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileAccordion === 'city' && (
                  <div className="mt-1 space-y-1 pl-4">
                    {SERVICE_CITIES.map((city) => {
                      const active = selectedCity === city;
                      return (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            onSelectCity(city);
                            setMobileOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] ${
                            active
                              ? 'bg-[#E8EAE0]/80 font-semibold text-[#24362C]'
                              : 'text-[#222B23] hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <span>{city}</span>
                          {active && <Check className="h-3.5 w-3.5 text-[#A8432E]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full rounded-xl bg-[#A8432E] px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get a free quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
