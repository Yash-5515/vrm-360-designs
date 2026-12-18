export type PageView =
  | 'home'
  | 'services'
  | 'designs'
  | 'projects'
  | 'reviews'
  | 'products'
  | 'compare'
  | 'quote';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlights: string[];
  recommendedFinish: string;
  indicativeRate: string;
  duration: string;
}

export interface ColourSwatch {
  id: string;
  name: string;
  code: string;
  hex: string;
  finish: string;
  roomTint: string;
  wallOverlay: string;
  moodNote: string;
  pairWith: string;
}

export interface DesignGalleryItem {
  id: string;
  title: string;
  category:
    | 'Living Room'
    | 'Bedroom'
    | 'Kids Room'
    | 'Textures'
    | 'Stencils'
    | 'False Ceiling & Wallpaper';
  shade: string;
  shadeHex: string;
  finish: string;
  locality: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  locality: string;
  scope: string;
  areaSqFt: string;
  duration: string;
  paintsUsed: string;
  image: string;
  highlight: string;
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  locality: string;
  duration: string;
  views: string;
  tag: string;
  thumbnail: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  locality: string;
  service: string;
  rating: number;
  date: string;
  quote: string;
  verifiedTag: string;
}

export const SERVICE_CITIES = [
  'Jaipur',
  'Bengaluru',
  'Hyderabad',
  'New Delhi',
  'Mumbai',
  'Uttar Pradesh',
] as const;

export type ServiceCity = (typeof SERVICE_CITIES)[number];

export const SITE_STATS = [
  { id: 'projects-done', value: 750, suffix: '+', label: 'Projects Done' },
  { id: 'running-projects', value: 28, suffix: '+', label: 'Running Projects' },
  { id: 'satisfied-clients', value: 722, suffix: '', label: 'Satisfied Clients' },
] as const;

export const JAIPUR_LOCALITIES = [
  'Jhotwara',
  'Vaishali Nagar',
  'Mansarovar',
  'Malviya Nagar',
  'C-Scheme',
  'Jagatpura',
  'Vidhyadhar Nagar',
  'Raja Park',
  'Bani Park',
  'Tonk Road',
  'Sodala',
  'Pratap Nagar',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'interior-painting',
    number: '01',
    title: 'Interior painting',
    shortDesc: 'Refresh a room or repaint your entire home.',
    fullDesc:
      'Complete interior wall and ceiling painting in Jaipur using low-VOC luxury emulsions. Includes furniture masking, two coats of putty sanding, primer sealing, and two crisp finish coats.',
    image: './images/services/interior.png',
    highlights: [
      'Laser-straight wall-ceiling cut-lines',
      'Dust-controlled sanding & furniture covering',
      'Zero-VOC & washable stain-resistant options',
      'Daily supervisor walkthroughs',
    ],
    recommendedFinish: 'Royale Glitz Ultra Matt / Velvet Touch Pearl Glo',
    indicativeRate: '₹18 – ₹34 / sq.ft',
    duration: '3 – 7 days (2BHK–4BHK)',
  },
  {
    id: 'exterior-painting',
    number: '02',
    title: 'Exterior painting',
    shortDesc: 'Protect your home from sun, rain and everyday wear.',
    fullDesc:
      'Built for Jaipur’s intense summer heat and monsoon showers. High-sheen elastomeric and dust-proof exterior coatings prevent flaking, algae streaks, and UV fading.',
    image: './images/services/exterior.png',
    highlights: [
      'High-pressure wall wash & crack V-grooving',
      'Heat-reflective & dust-pick-up resistant coats',
      'Safe scaffolding & parapet sealing',
      'Up to 10-year manufacturer warranty options',
    ],
    recommendedFinish: 'Apex Ultima Protek / Weathershield Powerflexx',
    indicativeRate: '₹22 – ₹42 / sq.ft',
    duration: '5 – 10 days',
  },
  {
    id: 'texture-painting',
    number: '03',
    title: 'Texture painting',
    shortDesc: 'Give a feature wall depth with textures and finishes.',
    fullDesc:
      'Artisanal trowel, stucco, limewash, metallic, and concrete-finish accent walls crafted by trained texture applicators for living rooms, foyers, and master suites.',
    image: './images/services/texture.png',
    highlights: [
      'Sample board preview in your room lighting',
      'Italian limewash, travertine & metallic effects',
      'Seamless corner & skirting detailing',
      'Protective clear topcoat sealing',
    ],
    recommendedFinish: 'Ultima Allura / Momento Dzine / Royale Play',
    indicativeRate: '₹75 – ₹185 / sq.ft',
    duration: '1 – 3 days per feature wall',
  },
  {
    id: 'waterproofing-solution',
    number: '04',
    title: 'Waterproofing solution',
    shortDesc: 'Stop dampness, seepage and efflorescence at the root.',
    fullDesc:
      'Scientific moisture inspection followed by terrace fibre-reinforced elastomeric membranes, bathroom grouting, and interior rising-damp barriers.',
    image: './images/services/waterproofing.png',
    highlights: [
      'Moisture-meter diagnosis before quoting',
      'Terrace, balcony & external wall sealing',
      'Anti-efflorescence salt-neutralizer primer',
      'Crack bridging up to 2mm hairline fissures',
    ],
    recommendedFinish: 'Smartcare Damp Proof Xtreme / Hydroloc Xtreme',
    indicativeRate: '₹35 – ₹75 / sq.ft',
    duration: '2 – 5 days',
  },
  {
    id: 'false-ceiling-designs',
    number: '05',
    title: 'False ceiling designs',
    shortDesc: 'Layered POP & gypsum ceilings with warm cove lighting.',
    fullDesc:
      'Custom peripheral cove ceilings, floating islands, recessed magnetic track channels, and crisp gypsum-board installations ready for seamless painting.',
    image: './images/services/false-ceiling.png',
    highlights: [
      'Saint-Gobain Gyproc & high-grade GI framing',
      'Precision LED cove & profile light cutouts',
      'Crack-free joint taping & smooth putty finish',
      '3D layout visualization before execution',
    ],
    recommendedFinish: 'Gypsum Board + Matte Ceiling Emulsion',
    indicativeRate: '₹85 – ₹145 / sq.ft',
    duration: '4 – 8 days',
  },
  {
    id: 'house-wallpapers',
    number: '06',
    title: 'House wallpapers',
    shortDesc: 'Imported linen, botanical & architectural wallcoverings.',
    fullDesc:
      'Curated Indian and European non-woven, vinyl, and textured grasscloth wallpapers installed with bubble-free laser alignment and mould-resistant adhesive.',
    image: './images/services/wallpaper.png',
    highlights: [
      '500+ curated catalogues brought to your home',
      'Invisible seam matching on patterned rolls',
      'Damp-check wall priming prior to pasting',
      'Washable & peel-friendly modern substrates',
    ],
    recommendedFinish: 'Non-woven Textured Vinyl / Linen Finish',
    indicativeRate: '₹65 – ₹160 / sq.ft',
    duration: '1 – 2 days',
  },
  {
    id: 'wall-design-painting',
    number: '07',
    title: 'Wall design painting',
    shortDesc: 'Geometric arches, colour-blocking & bespoke murals.',
    fullDesc:
      'Contemporary architectural wall graphics—from crisp mid-century arches and two-tone wainscoting to hand-painted botanical murals tailored to your furniture layout.',
    image: './images/services/wall-design.png',
    highlights: [
      'Custom proportion sketch matched to your wall',
      'Taped razor-sharp geometric edges',
      'Curated multi-shade colour harmonies',
      'Dead-matt designer emulsion finishes',
    ],
    recommendedFinish: 'Velvet Touch / Royale Glitz Ultra Matt',
    indicativeRate: '₹60 – ₹140 / sq.ft',
    duration: '1 – 3 days',
  },
  {
    id: 'stencil',
    number: '08',
    title: 'Stencil',
    shortDesc: 'Subtle metallic motifs, borders & heritage Jaipur patterns.',
    fullDesc:
      'Precision-cut reusable stencils applied in tonal matte or warm champagne-gold metallic glazes—an elegant alternative to wallpaper at a fraction of the cost.',
    image: './images/services/stencil.png',
    highlights: [
      'Rajasthani jharokha, floral & minimalist motifs',
      'Zero bleed edges with foam-roller technique',
      'Tonal matte or soft champagne-gold shimmer',
      'Quick single-day room transformation',
    ],
    recommendedFinish: 'Metallic Emulsion + Satin Base Coat',
    indicativeRate: '₹45 – ₹95 / sq.ft',
    duration: '1 day',
  },
  {
    id: 'kids-room-decor',
    number: '09',
    title: 'Kids room decor',
    shortDesc: 'Washable, zero-odour walls with playful themes.',
    fullDesc:
      'Safe, ultra-low-VOC kids rooms built to survive crayons, handprints, and growing tastes—featuring soft pastel murals, chalkboard zones, and anti-bacterial paints.',
    image: './images/services/kids-room.png',
    highlights: [
      'Odour-free & anti-bacterial certified paints',
      'High-scrub washability for easy wipe-downs',
      'Custom clouds, mountains, space & jungle themes',
      'Rounded soft-contrast colour palettes',
    ],
    recommendedFinish: 'Nippon Kidz / Odour Less Aircare / Royale Health Shield',
    indicativeRate: '₹45 – ₹110 / sq.ft',
    duration: '2 – 3 days',
  },
];

export const COLOUR_SWATCHES: ColourSwatch[] = [
  {
    id: 'warm-alabaster',
    name: 'Warm Alabaster',
    code: 'VH-101 · Chalk',
    hex: '#EEE7D6',
    finish: 'Ultra Matt',
    roomTint: 'rgba(238, 231, 214, 0.34)',
    wallOverlay: '#EEE7D6',
    moodNote:
      'Soft chalky cream that bounces Jaipur morning daylight cleanly without feeling sterile.',
    pairWith: 'Teak wood furniture, cane accents & matte black hardware',
  },
  {
    id: 'sandstone-taupe',
    name: 'Sandstone Taupe',
    code: 'VH-204 · Oat',
    hex: '#D6BD9F',
    finish: 'Velvet Sheen',
    roomTint: 'rgba(214, 189, 159, 0.32)',
    wallOverlay: '#D6BD9F',
    moodNote:
      'Sun-warmed desert neutral inspired by Jaipur sandstone—grounded, timeless, and calm.',
    pairWith: 'Warm linen drapes, travertine stone & brushed brass',
  },
  {
    id: 'baked-clay',
    name: 'Baked Clay',
    code: 'VH-312 · Terracotta',
    hex: '#BC795C',
    finish: 'Matte',
    roomTint: 'rgba(188, 121, 92, 0.34)',
    wallOverlay: '#BC795C',
    moodNote:
      'Rich earthy terracotta that anchors living room arches and dining feature walls.',
    pairWith: 'Bouclé cream upholstery, walnut wood & indoor olive plants',
  },
  {
    id: 'olive-sage',
    name: 'Olive Sage',
    code: 'VH-408 · Leaf',
    hex: '#899078',
    finish: 'Silk Matt',
    roomTint: 'rgba(137, 144, 120, 0.34)',
    wallOverlay: '#899078',
    moodNote:
      'Restful botanical sage that cools sun-drenched bedrooms and study corners naturally.',
    pairWith: 'Chalk white trims, oak shelving & woven jute rugs',
  },
  {
    id: 'forest-slate',
    name: 'Forest Slate',
    code: 'VH-515 · Forest',
    hex: '#4F6856',
    finish: 'Dead Matt',
    roomTint: 'rgba(79, 104, 86, 0.36)',
    wallOverlay: '#4F6856',
    moodNote:
      'Deep heritage green for statement libraries, headboards, and moody foyer panelling.',
    pairWith: 'Warm ivory ceilings, antique bronze & cognac leather',
  },
];

export const TRUST_PROMISES = [
  {
    title: 'Trained painters',
    subtitle: 'A dedicated crew for your home',
    icon: 'shield' as const,
  },
  {
    title: 'Itemised quotes',
    subtitle: 'Know what you’re paying for',
    icon: 'receipt' as const,
  },
  {
    title: 'Careful prep & clean-up',
    subtitle: 'We cover furniture and floors',
    icon: 'sparkles' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Book a home visit',
    description:
      'Tell us what you’d like to paint. We’ll visit your Jaipur home with laser measures and moisture checks.',
  },
  {
    step: 'STEP 02',
    title: 'Review your quote',
    description:
      'See exact costs for labour, putty, primer and paint buckets before you pick your colours and start date.',
  },
  {
    step: 'STEP 03',
    title: 'Leave the painting to us',
    description:
      'We mask your furniture, complete every coat on schedule, and do a thorough final walkthrough with you.',
  },
];

export const DESIGN_GALLERY: DesignGalleryItem[] = [
  {
    id: 'dg-1',
    title: 'Arched Terracotta Sanctuary',
    category: 'Living Room',
    shade: 'Baked Clay · Matte',
    shadeHex: '#A8432E',
    finish: 'Royale Glitz Ultra Matt',
    locality: 'Vaishali Nagar, Jaipur',
    image: './images/hero-living.png',
  },
  {
    id: 'dg-2',
    title: 'Sunlit Sage & Chalk Lounge',
    category: 'Living Room',
    shade: 'Warm Alabaster & Olive',
    shadeHex: '#899078',
    finish: 'Velvet Touch Pearl Glo',
    locality: 'C-Scheme, Jaipur',
    image: './images/services/interior.png',
  },
  {
    id: 'dg-3',
    title: 'Layered Gypsum Cove Ceiling',
    category: 'False Ceiling & Wallpaper',
    shade: 'Ivory Cove & Sandstone',
    shadeHex: '#D6BD9F',
    finish: 'Gyproc + Matte Emulsion',
    locality: 'Malviya Nagar, Jaipur',
    image: './images/services/false-ceiling.png',
  },
  {
    id: 'dg-4',
    title: 'Champagne Gold Mandala Stencil',
    category: 'Stencils',
    shade: 'Olive Sage + Gold Glaze',
    shadeHex: '#899078',
    finish: 'Metallic Accent Stencil',
    locality: 'Mansarovar, Jaipur',
    image: './images/services/stencil.png',
  },
  {
    id: 'dg-5',
    title: 'Botanical Linen Wallcovering',
    category: 'False Ceiling & Wallpaper',
    shade: 'Linen & Olive Botanical',
    shadeHex: '#6F7D63',
    finish: 'Imported Non-Woven Vinyl',
    locality: 'Raja Park, Jaipur',
    image: './images/services/wallpaper.png',
  },
  {
    id: 'dg-6',
    title: 'Travertine Limewash Feature Wall',
    category: 'Textures',
    shade: 'Sandstone Taupe',
    shadeHex: '#D6BD9F',
    finish: 'Ultima Allura Limewash',
    locality: 'Jhotwara, Jaipur',
    image: './images/services/texture.png',
  },
  {
    id: 'dg-7',
    title: 'Geometric Arch Colour Block',
    category: 'Textures',
    shade: 'Terracotta, Oat & Olive',
    shadeHex: '#BC795C',
    finish: 'Spotless NXT Dead Matt',
    locality: 'Jagatpura, Jaipur',
    image: './images/services/wall-design.png',
  },
  {
    id: 'dg-8',
    title: 'Pastel Mountain & Cloud Nursery',
    category: 'Kids Room',
    shade: 'Chalk & Soft Sage',
    shadeHex: '#A8B8A2',
    finish: 'Nippon Kidz Zero-VOC',
    locality: 'Vidhyadhar Nagar, Jaipur',
    image: './images/services/kids-room.png',
  },
  {
    id: 'dg-9',
    title: 'Serene Sage Master Bedroom',
    category: 'Bedroom',
    shade: 'Forest Slate & Chalk',
    shadeHex: '#4F6856',
    finish: 'Royale Luxury Shyne',
    locality: 'Bani Park, Jaipur',
    image: './images/services/stencil.png',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: '3BHK Independent Villa Repaint & Arch Feature',
    locality: 'Vaishali Nagar, Jaipur',
    scope: 'Interior Painting + Texture Feature Wall',
    areaSqFt: '2,650 sq.ft',
    duration: '6 Days',
    paintsUsed: 'Asian Paints Royale Glitz + Ultima Allura',
    image: './images/hero-living.png',
    highlight: 'Zero furniture dust, completed 1 day ahead of Diwali handover.',
  },
  {
    id: 'proj-2',
    title: 'Modern Duplex Exterior & Terrace Waterproofing',
    locality: 'Jhotwara, Jaipur',
    scope: 'Exterior Painting + Damp Proof Terrace Seal',
    areaSqFt: '3,800 sq.ft',
    duration: '8 Days',
    paintsUsed: 'Asian Paints Apex Ultima Protek + Smartcare Damp Proof',
    image: './images/services/exterior.png',
    highlight: 'Eliminated 3-year-old parapet seepage with 7-year warranty system.',
  },
  {
    id: 'proj-3',
    title: '4BHK False Ceiling, Wallpaper & Kids Suite',
    locality: 'Mansarovar, Jaipur',
    scope: 'False Ceiling + House Wallpapers + Kids Room Decor',
    areaSqFt: '3,100 sq.ft',
    duration: '9 Days',
    paintsUsed: 'Dulux Velvet Touch Pearl Glo + Nippon Kidz',
    image: './images/services/false-ceiling.png',
    highlight: 'Turnkey ceiling cove lighting paired with washable pastel nursery.',
  },
  {
    id: 'proj-4',
    title: 'Minimalist Courtyard Home & Limewash Dining',
    locality: 'Malviya Nagar, Jaipur',
    scope: 'Interior Painting + Wall Design + Stencil',
    areaSqFt: '2,200 sq.ft',
    duration: '5 Days',
    paintsUsed: 'JSW Halo Majestic Interiors + Metallic Stencil',
    image: './images/services/wall-design.png',
    highlight: 'Custom 3-tone arch mural colour-matched to client teak dining set.',
  },
];

export const YOUTUBE_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'yt-1',
    title: 'Vaishali Nagar 3BHK Full Interior + Terracotta Arch Walkthrough',
    locality: 'Vaishali Nagar, Jaipur',
    duration: '04:18',
    views: '14.2K views',
    tag: 'Home Tour',
    thumbnail: './images/hero-living.png',
  },
  {
    id: 'yt-2',
    title: 'How We Seal Terrace Dampness Before Painting in Jaipur',
    locality: 'Jhotwara, Jaipur',
    duration: '03:42',
    views: '9.8K views',
    tag: 'Waterproofing',
    thumbnail: './images/services/waterproofing.png',
  },
  {
    id: 'yt-3',
    title: 'POP False Ceiling + Cove Lighting + Wallpaper Execution Time-Lapse',
    locality: 'Mansarovar, Jaipur',
    duration: '05:06',
    views: '18.5K views',
    tag: '360° Makeover',
    thumbnail: './images/services/false-ceiling.png',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Sudhir Gupta',
    locality: 'Vaishali Nagar, Jaipur',
    service: 'Full Home Interior Painting',
    rating: 5,
    date: '2 weeks ago',
    quote:
      'VRM 360 Designs gave us an itemised quote on day one—down to the exact litres of Asian Paints Royale Glitz. The crew covered every wardrobe and sofa neatly, and the final walls look like a magazine.',
    verifiedTag: 'Verified Google Review',
  },
  {
    id: 'rev-2',
    name: 'Archana Pal',
    locality: 'Jhotwara, Jaipur',
    service: 'Waterproofing & Exterior Painting',
    rating: 5,
    date: '1 month ago',
    quote:
      'We had terrible dampness on our bedroom wall after every monsoon. Ramkishan ji inspected it with a moisture meter, fixed the terrace seepage first, and repainted the exterior cleanly on time.',
    verifiedTag: 'Verified Google Review',
  },
  {
    id: 'rev-3',
    name: 'Rajesh Aggarwal',
    locality: 'Mansarovar, Jaipur',
    service: 'False Ceiling & Texture Wall',
    rating: 5,
    date: '1 month ago',
    quote:
      'Super transparent rates and zero hidden charges. Suraj helped us shortlist shades for our drawing room and the metallic texture wall came out better than the 3D render.',
    verifiedTag: 'Verified Google Review',
  },
  {
    id: 'rev-4',
    name: 'Riya Rao',
    locality: 'Malviya Nagar, Jaipur',
    service: 'Kids Room Decor & Wallpapers',
    rating: 5,
    date: '2 months ago',
    quote:
      'Booked VRM 360 for our daughter’s room and botanical wallpaper in the dining area. Zero paint smell, super polite painters, and spotless clean-up before they left.',
    verifiedTag: 'Verified Google Review',
  },
];

export const COMPANY_INFO = {
  name: 'VRM 360 Designs',
  domain: 'vrm360designs.in',
  city: 'Jaipur',
  state: 'Rajasthan',
  address:
    '37-A, Vasudev Puri Colony, Shree Ram Nagar Road, Jhotwara, Jaipur - 302012, Rajasthan',
  hours: 'Open Daily: 9:00 AM – 9:00 PM',
  gstin: '08AMWPY1064E3ZG',
  youtubeHandle: '@VRM360DESIGNS',
  youtubeUrl: 'https://www.youtube.com/@VRM360DESIGNS',
  phoneDisplay: '+91 98290 00360',
  whatsappNumber: '919829000360',
  email: 'hello@vrm360designs.in',
  team: [
    {
      name: 'Mr. Manoj Yadav',
      role: 'Founder & CEO',
      bio: 'Leads overall vision, client partnerships, project standards, and 360° residential and commercial execution across Jaipur.',
      initials: 'MY',
      isLead: true,
    },
    {
      name: 'Mr. Ramkishan Yadav',
      role: 'Operations Manager',
      bio: 'Leads site quality audits, moisture diagnostics, crew scheduling, and on-time project handovers across Jaipur.',
      initials: 'RY',
      isLead: false,
    },
    {
      name: 'Suraj Yadav',
      role: 'Marketing Manager',
      bio: 'Heads colour consultations, transparent paint-rate advisory, client walkthroughs, and @VRM360DESIGNS project showcases.',
      initials: 'SY',
      isLead: false,
    },
    {
      name: 'Mrs. Vidhyawati Yadav',
      role: 'Office Manager',
      bio: 'Oversees GST billing, vendor material procurement across all 10 paint brands, and client support operations.',
      initials: 'VY',
      isLead: false,
    },
  ],
};
