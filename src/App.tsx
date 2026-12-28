import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { BrandKey } from './data/paintsData';
import { COMPANY_INFO, type PageView, type ServiceCity } from './data/siteData';
import { getLenis, useLenis } from './hooks/useLenis';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { DesignsGalleryPage } from './components/DesignsGalleryPage';
import { ProjectsPage, ReviewsPage } from './components/ProjectsAndReviewsPages';
import {
  ProductsPage,
  type QuotePaintSelection,
} from './components/ProductsPage';
import { ComparePaintsPage } from './components/ComparePaintsPage';
import { QuotePage } from './components/QuoteAndAboutPages';

const VALID_PAGES: PageView[] = [
  'home',
  'services',
  'designs',
  'projects',
  'reviews',
  'products',
  'compare',
  'quote',
];

function getInitialPage(): PageView {
  const hash = window.location.hash.replace('#', '') as PageView;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPage);
  const [selectedCity, setSelectedCity] = useState<ServiceCity>('Jaipur');
  const [isAboutInView, setIsAboutInView] = useState<boolean>(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState<boolean>(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    'interior-painting'
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandKey>('top-10');
  const [selectedPaints, setSelectedPaints] = useState<QuotePaintSelection[]>([]);
  const [activePreloadedPaint, setActivePreloadedPaint] =
    useState<QuotePaintSelection | null>(null);
  const [quoteInitialServices, setQuoteInitialServices] = useState<string[]>([
    'interior-painting',
  ]);
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteLocality, setQuoteLocality] = useState('');
  const [quoteNote, setQuoteNote] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleLenisScroll = useCallback(
    (scrollY: number) => {
      setIsHeaderScrolled(scrollY > 20);
      if (currentPage === 'home') {
        const aboutEl = document.getElementById('about');
        if (aboutEl) {
          const rect = aboutEl.getBoundingClientRect();
          const inView = rect.top <= window.innerHeight * 0.55 && rect.bottom >= 120;
          setIsAboutInView(inView);
        }
      } else {
        setIsAboutInView(false);
      }
    },
    [currentPage]
  );

  useLenis({ onScroll: handleLenisScroll });
  useScrollReveal([currentPage, selectedBrand]);

  const smoothScrollToElement = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      el.scrollIntoView({ behavior: 'auto' });
      return;
    }
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(el, { offset: -80, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    function scrollIfAboutHash() {
      if (window.location.hash === '#about') {
        setTimeout(() => {
          smoothScrollToElement(document.getElementById('about'));
        }, 80);
      }
    }

    function onHashChange() {
      setCurrentPage(getInitialPage());
      scrollIfAboutHash();
    }

    scrollIfAboutHash();
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [smoothScrollToElement]);

  useEffect(() => {
    if (currentPage !== 'home') {
      setIsAboutInView(false);
    }
  }, [currentPage]);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  function navigateTo(page: PageView) {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    requestAnimationFrame(() => {
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0 });
      }
    });
  }

  function handleScrollToAbout() {
    setIsAboutInView(true);
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.history.replaceState(null, '', '#about');
      setTimeout(() => {
        smoothScrollToElement(document.getElementById('about'));
      }, 90);
    } else {
      window.history.replaceState(null, '', '#about');
      smoothScrollToElement(document.getElementById('about'));
    }
  }

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    navigateTo('services');
  }

  function handleSelectBrand(brand: BrandKey) {
    setSelectedBrand(brand);
    navigateTo('products');
  }

  function scrollToCalculator() {
    requestAnimationFrame(() => {
      const el = document.getElementById('cost-calculator');
      const lenis = getLenis();
      if (el) {
        smoothScrollToElement(el);
      } else if (lenis) {
        lenis.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  function handleSelectProductForQuote(sel: QuotePaintSelection) {
    const key = `${sel.product.id}:${sel.size}`;
    setSelectedPaints((prev) => {
      const exists = prev.some((p) => `${p.product.id}:${p.size}` === key);
      if (exists) return prev;
      return [...prev, sel];
    });
    setActivePreloadedPaint(sel);
    setToastMessage(
      `Loaded ${sel.product.brandName} ${sel.product.name} (${sel.size}) in estimator.`
    );
    setCurrentPage('quote');
    if (window.location.hash !== '#quote') {
      window.location.hash = 'quote';
    }
    setTimeout(scrollToCalculator, 60);
  }

  function handleSendCompareToQuote(items: QuotePaintSelection[]) {
    setSelectedPaints((prev) => {
      const merged = [...prev];
      for (const item of items) {
        const key = `${item.product.id}:${item.size}`;
        if (!merged.some((m) => `${m.product.id}:${m.size}` === key)) {
          merged.push(item);
        }
      }
      return merged;
    });
    if (items.length > 0) {
      setActivePreloadedPaint(items[0]);
    }
    setToastMessage(`Loaded ${items.length} compared paints into estimator.`);
    setCurrentPage('quote');
    if (window.location.hash !== '#quote') {
      window.location.hash = 'quote';
    }
    setTimeout(scrollToCalculator, 60);
  }

  function handleRemovePaintFromQuote(productId: string, size: string) {
    setSelectedPaints((prev) =>
      prev.filter((p) => !(p.product.id === productId && p.size === size))
    );
  }

  function handleOpenQuoteWithLead(phone = '', locality = '') {
    if (phone) setQuotePhone(phone);
    if (locality) setQuoteLocality(locality);
    navigateTo('quote');
  }

  function handleQuoteService(serviceId: string) {
    setQuoteInitialServices([serviceId]);
    navigateTo('quote');
  }

  function handleBookLook(lookTitle: string) {
    setQuoteNote(`Interested in design look: ${lookTitle}`);
    navigateTo('quote');
  }

  const selectedForQuoteIds = selectedPaints.map(
    (s) => `${s.product.id}:${s.size}`
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#222B23]">
      <Navbar
        currentPage={currentPage}
        isAboutInView={isAboutInView}
        isScrolled={isHeaderScrolled}
        selectedCity={selectedCity}
        selectedBrand={selectedBrand}
        selectedServiceId={selectedServiceId}
        onSelectCity={setSelectedCity}
        onNavigate={navigateTo}
        onScrollToAbout={handleScrollToAbout}
        onSelectService={handleSelectService}
        onSelectBrand={handleSelectBrand}
        onOpenCompare={() => navigateTo('compare')}
        onOpenQuote={() => navigateTo('quote')}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            selectedCity={selectedCity}
            onNavigate={navigateTo}
            onSelectService={handleSelectService}
            onOpenQuoteWithLead={handleOpenQuoteWithLead}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onQuoteService={handleQuoteService}
          />
        )}
        {currentPage === 'designs' && (
          <DesignsGalleryPage onBookLook={handleBookLook} />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage onOpenQuote={() => navigateTo('quote')} />
        )}
        {currentPage === 'reviews' && (
          <ReviewsPage onOpenQuote={() => navigateTo('quote')} />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            selectedBrand={selectedBrand}
            selectedForQuoteIds={selectedForQuoteIds}
            onSelectBrand={setSelectedBrand}
            onSelectProductForQuote={handleSelectProductForQuote}
            onOpenCompare={() => navigateTo('compare')}
            onOpenQuote={() => navigateTo('quote')}
          />
        )}
        {currentPage === 'compare' && (
          <ComparePaintsPage onSendSelectedToQuote={handleSendCompareToQuote} />
        )}
        {currentPage === 'quote' && (
          <QuotePage
            key={`${quoteInitialServices.join(',')}-${quotePhone}-${quoteLocality}-${quoteNote}`}
            selectedCity={selectedCity}
            initialServiceIds={quoteInitialServices}
            initialPhone={quotePhone}
            initialLocality={quoteLocality}
            initialNote={quoteNote}
            selectedPaints={selectedPaints}
            activePreloadedPaint={activePreloadedPaint}
            onRemovePaint={handleRemovePaintFromQuote}
            onBrowseProducts={() => handleSelectBrand('top-10')}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onScrollToAbout={handleScrollToAbout}
        onSelectService={handleSelectService}
      />

      {/* Minimal Floating WhatsApp CTA Pill */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
          `Hi VRM 360 Designs, I'd like to enquire about painting/interior services in ${selectedCity}.`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-[#FAF8F5]/15 bg-[#24362C] text-[#FAF8F5] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1C2A22] sm:w-auto sm:px-4"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4 shrink-0"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.01c-.25.69-1.45 1.32-2.01 1.41-.51.08-1.17.11-1.88-.12-.44-.14-.99-.32-1.7-.63-2.99-1.29-4.95-4.3-5.1-4.5-.15-.2-1.22-1.62-1.22-3.09s.77-2.19 1.04-2.49c.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.17 1.42Z" />
        </svg>
        <span className="hidden text-[13px] font-medium tracking-[0.01em] sm:inline">
          WhatsApp
        </span>
      </a>

      {/* Quote Selection Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 right-5 z-50 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#24362C] px-4 py-3 text-xs font-medium text-[#FFFDF8] shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F4EDE0]" />
            <span>{toastMessage}</span>
            {currentPage !== 'quote' && (
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  navigateTo('quote');
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-[#A8432E] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#8E3624] cursor-pointer"
              >
                Open Quote
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
