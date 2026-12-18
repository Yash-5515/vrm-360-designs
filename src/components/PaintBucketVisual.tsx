interface PaintBucketVisualProps {
  image?: string;
  name: string;
  brandName: string;
  accent: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PaintBucketVisual({
  image,
  name,
  brandName,
  accent,
  size = 'md',
}: PaintBucketVisualProps) {
  const heightClass =
    size === 'sm' ? 'h-20 w-20' : size === 'lg' ? 'h-32 w-32' : 'h-28 w-full';

  if (image) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl bg-white p-3 ${heightClass}`}
      >
        <img
          src={image}
          alt={`${brandName} ${name}`}
          loading="lazy"
          className="h-20 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  // Crisp bespoke SVG bucket for brands without uploaded bucket grids (e.g. Sherwin-Williams, British Paint, Berger)
  const shortBrand = brandName
    .replace(' Paint', '')
    .replace('Sherwin Williams', 'SW')
    .toUpperCase();

  return (
    <div
      className={`flex items-center justify-center rounded-xl bg-white p-2 ${heightClass}`}
    >
      <svg
        viewBox="0 0 110 110"
        className="h-24 w-24 transition-transform duration-300 group-hover:scale-105"
        aria-label={`${brandName} ${name} bucket`}
      >
        <defs>
          <linearGradient id={`grad-${accent.replace('#', '')}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F5F5F4" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E7E5E4" />
          </linearGradient>
        </defs>
        {/* Subtle shadow */}
        <ellipse cx="55" cy="98" rx="34" ry="5" fill="#000000" opacity="0.08" />
        {/* Bucket body */}
        <path
          d="M23 28 L87 28 L81 92 C81 95 69 97 55 97 C41 97 29 95 29 92 Z"
          fill={`url(#grad-${accent.replace('#', '')})`}
          stroke="#D6D3D1"
          strokeWidth="1.2"
        />
        {/* Brand colour band */}
        <path
          d="M25.5 42 L84.5 42 L82 76 L28 76 Z"
          fill={accent}
          opacity="0.93"
        />
        {/* Lid */}
        <rect x="20" y="18" width="70" height="10" rx="3.5" fill={accent} />
        <rect x="20" y="25" width="70" height="4" rx="1.5" fill="#FFFFFF" opacity="0.35" />
        {/* Handle */}
        <path
          d="M23 30 C16 42, 16 62, 27 71"
          fill="none"
          stroke="#A8A29E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Label typography */}
        <text
          x="55"
          y="57"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
          letterSpacing="0.6"
        >
          {shortBrand}
        </text>
        <text
          x="55"
          y="69"
          textAnchor="middle"
          fill="#FFFFFF"
          opacity="0.88"
          fontSize="6.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          PRO COATINGS
        </text>
      </svg>
    </div>
  );
}
