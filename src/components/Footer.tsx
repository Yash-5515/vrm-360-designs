import { COMPANY_INFO, SERVICES, type PageView } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onScrollToAbout: () => void;
  onSelectService: (serviceId: string) => void;
}

export function Footer({ onNavigate, onScrollToAbout, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#24362C] text-[#FFFDF8]">
      <div className="reveal mx-auto max-w-[1320px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="./VRM%20logo.png"
                alt="VRM 360 Designs"
                className="h-16 w-16 md:h-20 md:w-20 shrink-0 rounded-xl bg-white p-1 object-contain"
              />
              <span className="font-display text-lg font-semibold tracking-wide text-[#FFFDF8]">
                VRM 360 Designs
              </span>
            </div>
            <p className="mt-3.5 max-w-sm text-[13.5px] leading-relaxed text-[#FFFDF8]/75">
              Professional home painting, textures, false ceilings &amp; 360° interiors in
              Jaipur.
            </p>
            <p className="mt-3 text-xs text-[#FFFDF8]/55">
              {COMPANY_INFO.address}
              <br />
              {COMPANY_INFO.hours} · GSTIN: {COMPANY_INFO.gstin}
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[13.5px] font-semibold text-[#FFFDF8]">Services</h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#FFFDF8]/70">
              {SERVICES.slice(0, 5).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-semibold text-[#FFFDF8]">Explore</h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#FFFDF8]/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('designs')}
                  className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                >
                  Colour studio &amp; designs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                >
                  Paint rates &amp; brands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('compare')}
                  className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                >
                  Compare paints
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                >
                  Jaipur projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="transition-colors hover:text-[#FFFDF8] cursor-pointer"
                >
                  Get a free quote
                </button>
              </li>
            </ul>
          </div>

          {/* Service Area Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-semibold text-[#FFFDF8]">Service area</h3>
            <ul className="mt-3 space-y-2 text-[13px] text-[#FFFDF8]/70">
              <li>Jaipur, Rajasthan</li>
              <li>Jhotwara · Vaishali Nagar</li>
              <li>Mansarovar · Malviya Nagar</li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="text-[#F4EDE0] underline-offset-4 hover:underline cursor-pointer"
                >
                  Check availability
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#FFFDF8]/12 pt-6 text-xs text-[#FFFDF8]/60 sm:flex-row sm:items-center">
          <p>© 2026 VRM 360 Designs · {COMPANY_INFO.domain}</p>
          <div className="flex items-center gap-5">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onScrollToAbout();
              }}
              className="hover:text-[#FFFDF8] cursor-pointer"
            >
              About &amp; GST Info
            </a>
            <a
              href={COMPANY_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFFDF8]"
            >
              YouTube {COMPANY_INFO.youtubeHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
