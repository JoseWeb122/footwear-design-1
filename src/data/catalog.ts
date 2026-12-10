import {
  AdditionalBrand,
  CategoryItem,
  EditorialStory,
  FeaturedBrand,
  OrthoticSubcategory,
  Product,
  SampleTestimonial,
  ShoeWidth,
  WidthOptionMeta,
} from '../types/store';

/**
 * Editable front-end brand identity & placeholder contact details.
 * Replace these placeholders with verified store details before production launch.
 */
export const STORE_CONFIG = {
  brandName: 'CALDER & SOLE',
  brandPlaceholderNote: 'Editable Brand Name Placeholder',
  tagline: 'Comfort, Crafted Around You.',
  announcements: [
    'Discover Better Comfort. Find Your Perfect Fit.',
    'Narrow to Extra-Wide Widths — Thoughtfully Curated Footwear.',
    'Explore Birkenstock, Mephisto, New Balance & 20+ Comfort Brands.',
  ],
  freeShippingThreshold: 150,
  placeholders: {
    addressLine1: '[Store Street Address Placeholder]',
    addressLine2: '[City, State / Province, Postal Code]',
    phone: '[Store Phone Placeholder]',
    email: '[hello@yourstore-domain.example]',
    hours: '[Mon–Sat: 10:00 AM – 6:00 PM · Sun: Placeholder]',
    foundedNote: '[Year Established / Heritage Placeholder]',
    socialNote: 'Social channel placeholders — connect verified accounts prior to launch.',
  },
};

export const ALL_WIDTHS: ShoeWidth[] = [
  'Narrow',
  'Medium',
  'Wide',
  'Extra Wide',
];

export const WIDTH_OPTIONS: WidthOptionMeta[] = [
  {
    id: 'Narrow',
    code: 'N / AA–B',
    title: 'Narrow',
    shortNote: 'Tailored heel & slender midfoot',
    description:
      'Designed for slimmer foot profiles seeking a snug, secure hold through the heel and instep without excess room or slipping.',
    forefootScale: 0.82,
    idealFor: 'Slender forefoot and narrow heel proportions',
  },
  {
    id: 'Medium',
    code: 'M / B–D',
    title: 'Medium',
    shortNote: 'Balanced everyday proportion',
    description:
      'Our standard balanced fit offering natural toe room and contoured arch contact across classic walking shoes, sandals, and loafers.',
    forefootScale: 1.0,
    idealFor: 'Standard width profiles and everyday versatility',
  },
  {
    id: 'Wide',
    code: 'W / D–2E',
    title: 'Wide',
    shortNote: 'Generous forefoot & instep ease',
    description:
      'Provides welcome extra breadth across the ball of the foot and relaxed instep volume for comfortable all-day movement.',
    forefootScale: 1.18,
    idealFor: 'Fuller forefeet, higher insteps, or light orthotic inserts',
  },
  {
    id: 'Extra Wide',
    code: 'XW / 2E–4E',
    title: 'Extra Wide',
    shortNote: 'Maximum depth & uncrowded toe box',
    description:
      'Engineered with generous width, deep interior volume, and rounded toe boxes to reduce pressure and accommodate supportive insoles.',
    forefootScale: 1.34,
    idealFor: 'Broader foot shapes and removable orthotic accommodations',
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    slug: 'comfort-shoes',
    title: 'Comfort Shoes',
    shortTitle: 'Comfort Shoes',
    description: 'Everyday footwear designed for lasting comfort.',
    image: './images/product-loafer.jpg',
    fallback: './images/product-loafer.jpg',
    cta: 'Explore Collection',
  },
  {
    slug: 'walking-shoes',
    title: 'Walking Shoes',
    shortTitle: 'Walking Shoes',
    description: 'Supportive styles for everyday movement.',
    image: './images/editorial-walking.jpg',
    fallback: './images/editorial-walking.jpg',
    cta: 'Explore Collection',
  },
  {
    slug: 'orthotics',
    title: 'Orthotics & Arch Supports',
    shortTitle: 'Orthotics',
    description: 'Discover additional support and cushioning.',
    image: './images/orthotics-hero.jpg',
    fallback: './images/orthotics-hero.jpg',
    cta: 'Explore Collection',
  },
  {
    slug: 'wide-extra-wide',
    title: 'Wide & Extra-Wide Shoes',
    shortTitle: 'Wide & Extra-Wide',
    description: 'More room, better fit, greater comfort.',
    image: './images/product-wide-walker.jpg',
    fallback: './images/product-wide-walker.jpg',
    cta: 'Explore Collection',
  },
];

export const ORTHOTIC_SUBCATEGORIES: {
  id: OrthoticSubcategory;
  title: string;
  description: string;
  image: string;
  fallback: string;
  productHint: string;
}[] = [
  {
    id: 'arch-supports',
    title: 'Arch Supports',
    description:
      'Structured contours designed to cradle the midfoot and complement everyday walking footwear.',
    image: './images/product-orthotic-insole.jpg',
    fallback: './images/product-orthotic-insole.jpg',
    productHint: 'Contoured Leather & Cork',
  },
  {
    id: 'orthotic-insoles',
    title: 'Orthotic Insoles',
    description:
      'Full-length removable inserts combining firm heel cupping with adaptive natural cork layers.',
    image: './images/orthotics-hero.jpg',
    fallback: './images/orthotics-hero.jpg',
    productHint: 'Full-Length Support',
  },
  {
    id: 'everyday-cushioning',
    title: 'Everyday Cushioning',
    description:
      'Soft, responsive heel and forefoot cushioning pads built for long days standing or walking.',
    image:
      'https://images.pexels.com/photos/40290856/pexels-photo-40290856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fallback: './images/product-orthotic-insole.jpg',
    productHint: 'Layered Comfort Foam',
  },
];

/**
 * Sample product catalog for front-end demonstration.
 * Prices, colors, sizes, widths, and availability are editable placeholder values
 * and do not represent live or verified store inventory.
 */
export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'birkenstock-arizona-sandals',
    brand: 'Birkenstock',
    name: 'Arizona Suede Sandals',
    subtitle: 'Two-strap contoured cork-latex footbed sandal (Sample)',
    price: 160,
    category: 'comfort-shoes',
    collections: ['comfort-shoes'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Narrow', 'Medium', 'Wide'],
    widthLabel: 'Narrow – Wide',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: [
      { name: 'Warm Taupe Suede', hex: '#7A6859', imageIndex: 0 },
      { name: 'Deep Espresso', hex: '#38251E', imageIndex: 1 },
      { name: 'Latte Sand', hex: '#C9AD91', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-birkenstock.jpg',
        fallback: './images/product-birkenstock.jpg',
        alt: 'Birkenstock Arizona two-strap suede cork-footbed sandals on warm ivory studio surface',
      },
      {
        src: 'https://images.pexels.com/photos/12896849/pexels-photo-12896849.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-birkenstock.jpg',
        alt: 'Close-up of brown leather buckled sandals resting on natural wood surface',
      },
      {
        src: 'https://images.pexels.com/photos/32900824/pexels-photo-32900824.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/boutique-interior.jpg',
        alt: 'Classic brown comfort sandals styled inside a minimalist warm interior',
      },
    ],
    description:
      'An iconic two-strap silhouette crafted around a contoured cork and natural latex footbed that gradually adapts to the wearer. Adjustable brushed metal buckles allow personalized comfort across seasons.',
    highlights: [
      'Contoured cork-latex footbed with suede lining',
      'Dual adjustable antique-tone metal buckles',
      'Supple suede leather upper in neutral earth tones',
      'Lightweight, flexible EVA outsole',
    ],
    materials: 'Upper: Brushed suede leather. Footbed lining: Natural suede. Core: Cork & latex blend. Sole: Lightweight EVA.',
    supportNotes: 'Deep heel cup, raised toe bar, and sculpted longitudinal arch contour designed for balanced weight distribution.',
    fitNotes: 'Offered in Narrow, Medium, and Wide sample fits. If between whole sizes, customers often prefer sizing down for a close contour.',
    careNotes: 'Brush suede gently with a soft crepe brush. Keep away from prolonged direct heat or soaking.',
  },
  {
    id: 'prod-2',
    slug: 'mephisto-leather-walking-shoes',
    brand: 'Mephisto',
    name: 'Handcrafted Leather Walking Shoes',
    subtitle: 'Full-grain calfskin walking shoe with shock-absorbing sole (Sample)',
    price: 345,
    category: 'walking-shoes',
    collections: ['walking-shoes', 'comfort-shoes', 'wide-extra-wide'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Medium', 'Wide'],
    widthLabel: 'Medium – Wide',
    sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
    colors: [
      { name: 'Espresso Calfskin', hex: '#3B261E', imageIndex: 0 },
      { name: 'Burnished Caramel', hex: '#8F5B3A', imageIndex: 1 },
      { name: 'Dark Roast', hex: '#241713', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-mephisto.jpg',
        fallback: './images/product-mephisto.jpg',
        alt: 'Mephisto style dark espresso full-grain leather comfort walking shoes on travertine stone',
      },
      {
        src: 'https://images.pexels.com/photos/30133918/pexels-photo-30133918.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-mephisto.jpg',
        alt: 'Editorial detail of crafted brown leather footwear on ceramic plinth',
      },
      {
        src: 'https://images.pexels.com/photos/8159366/pexels-photo-8159366.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/hero-editorial.jpg',
        alt: 'Brown leather walking shoes paired with warm khaki trousers indoors',
      },
    ],
    description:
      'Refined European-inspired craftsmanship meets effortless all-day walkability. Built from supple full-grain espresso leather with a cushioned collar, breathable leather lining, and removable anatomical footbed.',
    highlights: [
      'Full-grain smooth calfskin leather upper and lining',
      'Cushioned midsole engineered to soften heel strike',
      'Removable footbed accommodates personal orthotics',
      'Padded ankle collar and smooth tonal lace-up closure',
    ],
    materials: 'Upper & Lining: Full-grain leather. Insole: Removable leather-covered cushioned footbed. Outsole: Natural rubber traction compound.',
    supportNotes: 'Combines flexible forefoot cushioning with a structured heel counter for steady, unhurried walking comfort.',
    fitNotes: 'Available in Medium and Wide sample widths with generous instep adjustability via traditional lacing.',
    careNotes: 'Wipe with a soft damp cloth and condition periodically with neutral or espresso leather cream.',
  },
  {
    id: 'prod-3',
    slug: 'new-balance-walking-sneakers',
    brand: 'New Balance',
    name: 'Heritage Walking Sneakers',
    subtitle: 'Suede and mesh supportive everyday walking sneaker (Sample)',
    price: 175,
    category: 'walking-shoes',
    collections: ['walking-shoes', 'wide-extra-wide'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Narrow', 'Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'Narrow – Extra Wide',
    sizes: ['6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
    colors: [
      { name: 'Warm Sand & Oat', hex: '#D4C3AE', imageIndex: 0 },
      { name: 'Soft Taupe', hex: '#A99583', imageIndex: 1 },
      { name: 'Cream Ivory', hex: '#EFE9DE', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-newbalance.jpg',
        fallback: './images/product-newbalance.jpg',
        alt: 'Neutral warm sand and taupe suede-and-mesh walking sneakers on ivory studio surface',
      },
      {
        src: 'https://images.pexels.com/photos/32044922/pexels-photo-32044922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-newbalance.jpg',
        alt: 'Close-up detail of layered suede and mesh New Balance heritage sneaker craftsmanship',
      },
      {
        src: 'https://images.pexels.com/photos/39312949/pexels-photo-39312949.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/editorial-walking.jpg',
        alt: 'Person wearing beige trousers and neutral walking sneakers strolling on textured sidewalk',
      },
    ],
    description:
      'Performance-inspired walking comfort finished in a quiet luxury neutral palette. Breathable mesh panels and velvety suede overlays sit atop a sculpted dual-density cushioned midsole offered across all four width categories.',
    highlights: [
      'Full width spectrum from Narrow to Extra Wide',
      'Dual-density cushioned midsole for daily mileage',
      'Breathable woven mesh with soft suede overlays',
      'Removable insole ready for custom or off-the-shelf inserts',
    ],
    materials: 'Upper: Pigskin suede and breathable engineered mesh. Midsole: Sculpted EVA & polyurethane stability blend. Outsole: High-wear rubber.',
    supportNotes: 'Stable heel cradle and smooth heel-to-toe transition geared toward daily walks and extended time on your feet.',
    fitNotes: 'True to length across Narrow, Medium, Wide, and Extra Wide widths. Ideal starting point for multi-width comparison.',
    careNotes: 'Spot clean mesh with mild soap and cool water; brush suede overlays lightly once dry.',
  },
  {
    id: 'prod-4',
    slug: 'premium-arch-support-insoles',
    brand: 'Calder Atelier',
    name: 'Premium Arch Support Insoles',
    subtitle: 'Vegetable-tanned leather & molded cork arch insert (Sample)',
    price: 78,
    category: 'orthotics',
    collections: ['orthotics'],
    orthoticSubcategory: 'arch-supports',
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: false,
    widths: ['Narrow', 'Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'All Width Profiles',
    sizes: ['US 5–6', 'US 7–8', 'US 9–10', 'US 11–12', 'US 13–14'],
    colors: [
      { name: 'Caramel Leather', hex: '#A8754E', imageIndex: 0 },
      { name: 'Natural Cork & Tan', hex: '#C9AD91', imageIndex: 1 },
    ],
    images: [
      {
        src: './images/product-orthotic-insole.jpg',
        fallback: './images/product-orthotic-insole.jpg',
        alt: 'Premium contoured caramel leather and natural cork arch support insoles on warm ivory studio background',
      },
      {
        src: './images/orthotics-hero.jpg',
        fallback: './images/orthotics-hero.jpg',
        alt: 'Close-up editorial arrangement of contoured arch support inserts and cork footbeds on walnut surface',
      },
    ],
    description:
      'Thoughtfully sculpted comfort inserts finished in breathable caramel vegetable-tanned leather over a natural cork and espresso cushioning core. Designed to upgrade everyday walking shoes and loafers with structured support.',
    highlights: [
      'Breathable vegetable-tanned leather top surface',
      'Sculpted anatomical arch contour and deep heel cup',
      'Resilient cork-and-EVA shock-absorbing base',
      'Trim-to-fit forefoot guidance for versatile pairing',
    ],
    materials: 'Top Cover: Smooth vegetable-tanned leather. Mid-layer: Natural granulated cork. Base: Contoured high-density EVA cushion.',
    supportNotes: 'Comfort-focused everyday support designed to complement standard and wide footwear. Not a medical or diagnostic device.',
    fitNotes: 'Best paired with shoes featuring removable factory insoles. Select your standard shoe size range and preferred width profile.',
    careNotes: 'Air out between wears; wipe leather surface lightly with a dry or slightly damp cloth.',
  },
  {
    id: 'prod-5',
    slug: 'comfort-leather-loafers',
    brand: 'Mephisto',
    name: 'Comfort Leather Loafers',
    subtitle: 'Hand-sewn cognac slip-on loafer with cushioned sole (Sample)',
    price: 295,
    category: 'comfort-shoes',
    collections: ['comfort-shoes'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Narrow', 'Medium', 'Wide'],
    widthLabel: 'Narrow – Wide',
    sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '11'],
    colors: [
      { name: 'Warm Caramel', hex: '#9E6138', imageIndex: 0 },
      { name: 'Deep Espresso', hex: '#38251E', imageIndex: 1 },
      { name: 'Roasted Walnut', hex: '#5A3A29', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-loafer.jpg',
        fallback: './images/product-loafer.jpg',
        alt: 'Supple warm caramel-cognac leather comfort slip-on loafers with cushioned espresso sole',
      },
      {
        src: 'https://images.pexels.com/photos/38555504/pexels-photo-38555504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-loafer.jpg',
        alt: 'Brown leather slip-on moccasin loafers paired with beige trousers',
      },
    ],
    description:
      'Timeless slip-on elegance paired with discreet, day-long cushioning. Hand-stitched apron detailing and a soft, rounded toe box let you transition effortlessly from travel days to tailored evenings.',
    highlights: [
      'Supple full-grain leather upper with hand-sewn apron',
      'Discreet flexible espresso rubber outsole',
      'Soft leather lining and padded heel cushion',
      'Effortless slip-on profile with balanced arch cradle',
    ],
    materials: 'Upper: Full-grain caramel leather. Lining: Soft calfskin. Footbed: Cushioned leather-lined insert. Sole: Flexible elastomer.',
    supportNotes: 'Gentle midfoot support and shock-absorbing heel pad concealed within a refined, dress-casual silhouette.',
    fitNotes: 'Offered in Narrow, Medium, and Wide. Leather naturally softens and molds gently to your instep after the first few wears.',
    careNotes: 'Use cedar shoe trees when storing and polish lightly with matching caramel or neutral cream.',
  },
  {
    id: 'prod-6',
    slug: 'supportive-everyday-sneakers',
    brand: 'Finn Comfort',
    name: 'Supportive Everyday Sneakers',
    subtitle: 'Minimalist ivory leather sneaker with cushioned footbed (Sample)',
    price: 215,
    category: 'walking-shoes',
    collections: ['walking-shoes', 'comfort-shoes'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Narrow', 'Medium', 'Wide'],
    widthLabel: 'Narrow – Wide',
    sizes: ['6', '7', '8', '8.5', '9', '9.5', '10', '11'],
    colors: [
      { name: 'Cream Ivory', hex: '#F3EDE2', imageIndex: 0 },
      { name: 'Espresso & Cream', hex: '#5C463B', imageIndex: 1 },
    ],
    images: [
      {
        src: 'https://images.pexels.com/photos/7193629/pexels-photo-7193629.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/editorial-walking.jpg',
        alt: 'Minimalist ivory comfort sneakers resting on a warm wooden chair against a light backdrop',
      },
      {
        src: './images/editorial-walking.jpg',
        fallback: './images/editorial-walking.jpg',
        alt: 'Person in warm taupe wool trousers walking in cream and espresso everyday sneakers across stone courtyard',
      },
    ],
    description:
      'Clean architectural lines meet thoughtful underfoot comfort. Crafted for effortless daily pairing with relaxed tailoring, knitwear, and weekend travel wardrobes.',
    highlights: [
      'Smooth breathable leather upper with clean profile',
      'Anatomically shaped, removable cushioned footbed',
      'Flexible cupsole designed for smooth everyday steps',
      'Padded tongue and collar prevent pressure points',
    ],
    materials: 'Upper: Smooth nappa leather. Lining: Soft breathable leather. Outsole: Lightweight stitched rubber cupsole.',
    supportNotes: 'Balanced everyday cushioning with a wide, stable base and subtle arch profile.',
    fitNotes: 'Fits true to size in Narrow, Medium, and Wide. Removable insole allows simple swap with low-profile arch inserts.',
    careNotes: 'Clean smooth leather with a soft cloth and gentle cream leather cleanser.',
  },
  {
    id: 'prod-7',
    slug: 'orthotic-friendly-walking-shoes',
    brand: 'Naot',
    name: 'Orthotic-Friendly Walking Shoes',
    subtitle: 'Extra-depth leather derby crafted for custom inserts (Sample)',
    price: 240,
    category: 'comfort-shoes',
    collections: ['comfort-shoes', 'walking-shoes', 'wide-extra-wide'],
    availability: 'Limited Sample Sizes',
    featured: true,
    isFootwear: true,
    widths: ['Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'Medium – Extra Wide',
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
    colors: [
      { name: 'Chestnut Brown', hex: '#68412B', imageIndex: 0 },
      { name: 'Dark Roast', hex: '#2B1B15', imageIndex: 1 },
    ],
    images: [
      {
        src: 'https://images.pexels.com/photos/9965910/pexels-photo-9965910.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-mephisto.jpg',
        alt: 'Classic brown leather orthotic-friendly walking shoes in warm studio light',
      },
      {
        src: 'https://images.pexels.com/photos/8159366/pexels-photo-8159366.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-wide-walker.jpg',
        alt: 'Brown leather walking shoes worn with relaxed neutral trousers',
      },
    ],
    description:
      'Refined exterior styling paired with discreet interior depth. Features a fully removable dual-layer footbed so you can effortlessly insert full-length orthotics without sacrificing a sleek silhouette.',
    highlights: [
      'Extra-depth last engineered for removable orthotics',
      'Supple vegetable-finished brown leather upper',
      'Firm heel stabilizer for confident stride alignment',
      'Slip-resistant, lightweight walking outsole',
    ],
    materials: 'Upper: Full-grain chestnut leather. Footbed: Removable cork & latex cushion. Outsole: Lightweight polyurethane.',
    supportNotes: 'Built specifically to pair seamlessly with full-length arch supports and custom orthotic inserts.',
    fitNotes: 'Available in Medium, Wide, and Extra Wide widths. Generous vertical toe room prevents crowding.',
    careNotes: 'Buff with a horsehair brush and condition occasionally to preserve rich patina.',
  },
  {
    id: 'prod-8',
    slug: 'extra-wide-comfort-shoes',
    brand: 'SAS',
    name: 'Extra-Wide Nubuck Comfort Shoes',
    subtitle: 'Generous toe-box walking shoe in dark roast nubuck (Sample)',
    price: 228,
    category: 'wide-extra-wide',
    collections: ['wide-extra-wide', 'walking-shoes', 'comfort-shoes'],
    availability: 'Sample In Stock',
    featured: true,
    isFootwear: true,
    widths: ['Wide', 'Extra Wide'],
    widthLabel: 'Wide & Extra Wide',
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12', '13'],
    colors: [
      { name: 'Dark Roast Nubuck', hex: '#433026', imageIndex: 0 },
      { name: 'Soft Taupe Nubuck', hex: '#8A7868', imageIndex: 1 },
      { name: 'Espresso', hex: '#2E1F19', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-wide-walker.jpg',
        fallback: './images/product-wide-walker.jpg',
        alt: 'Dark roast brown nubuck leather extra-wide comfort lace-up walking shoes on warm ivory studio ledge',
      },
      {
        src: 'https://images.pexels.com/photos/36553725/pexels-photo-36553725.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-wide-walker.jpg',
        alt: 'Brown comfort walking shoes worn outdoors with light beige trousers in warm sunlight',
      },
    ],
    description:
      'Crafted with unhurried room across the forefoot and toes, our Extra-Wide Nubuck Comfort Shoe removes pinching and tightness from daily wear. Velvety dark roast nubuck is paired with a plush taupe lining and forgiving cushioned sole.',
    highlights: [
      'True Wide (2E) and Extra-Wide (4E) sample proportions',
      'Anatomically rounded toe box for natural toe splay',
      'Velvety water-resistant nubuck leather upper',
      'Breathable padded collar and removable cushioned insole',
    ],
    materials: 'Upper: Supple nubuck leather. Lining: Soft moisture-wicking knit & leather. Outsole: Cushion-flex polyurethane.',
    supportNotes: 'Broad, stable platform with soft heel absorption and generous interior volume for orthotic inserts.',
    fitNotes: 'Dedicated Wide and Extra-Wide build providing extra width across both the ball of the foot and instep.',
    careNotes: 'Treat with a breathable nubuck protector spray and refresh nap gently with a suede brush.',
  },
  {
    id: 'prod-9',
    slug: 'contoured-cork-orthotic-insoles',
    brand: 'Superfeet',
    name: 'Contoured Cork Orthotic Insoles',
    subtitle: 'Full-length sculpted support insole for walking shoes (Sample)',
    price: 68,
    category: 'orthotics',
    collections: ['orthotics'],
    orthoticSubcategory: 'orthotic-insoles',
    availability: 'Sample In Stock',
    featured: false,
    isFootwear: false,
    widths: ['Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'Medium – Extra Wide',
    sizes: ['US 6–7', 'US 8–9', 'US 10–11', 'US 12–13'],
    colors: [
      { name: 'Natural Cork & Espresso', hex: '#B48B61', imageIndex: 0 },
      { name: 'Warm Caramel', hex: '#A8754E', imageIndex: 1 },
    ],
    images: [
      {
        src: './images/orthotics-hero.jpg',
        fallback: './images/orthotics-hero.jpg',
        alt: 'Full-length contoured natural cork orthotic insole displayed on warm walnut table',
      },
      {
        src: './images/product-orthotic-insole.jpg',
        fallback: './images/product-orthotic-insole.jpg',
        alt: 'Pair of sculpted caramel leather and cork insoles in clean studio lighting',
      },
    ],
    description:
      'Full-length structured orthotic insoles engineered to deliver steady heel cradling and resilient midfoot support inside sneakers, boots, and lace-up walking shoes.',
    highlights: [
      'Deep structured heel cup for steady positioning',
      'Layered natural cork and cushioning foam core',
      'Fits medium, wide, and extra-wide walking silhouettes',
      'Durable, breathable surface for everyday use',
    ],
    materials: 'Top Layer: Smooth suede-touch leather. Core: Molded cork-composite. Base: Responsive cushioned polymer.',
    supportNotes: 'Medium-firm everyday support contour designed to complement walking and athletic footwear. Non-medical comfort product.',
    fitNotes: 'Remove your shoe’s existing liner before inserting. Trim toe edge lightly only if needed.',
    careNotes: 'Spot clean by hand and allow to air dry naturally away from direct heat.',
  },
  {
    id: 'prod-10',
    slug: 'everyday-cushioning-comfort-pads',
    brand: 'Aetrex',
    name: 'Everyday Cushioning Inserts',
    subtitle: 'Triple-layer espresso & latte plush comfort pads (Sample)',
    price: 48,
    category: 'orthotics',
    collections: ['orthotics'],
    orthoticSubcategory: 'everyday-cushioning',
    availability: 'Sample In Stock',
    featured: false,
    isFootwear: false,
    widths: ['Narrow', 'Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'All Width Profiles',
    sizes: ['US 5–6', 'US 7–8', 'US 9–10', 'US 11–12'],
    colors: [
      { name: 'Espresso & Latte', hex: '#5D4337', imageIndex: 0 },
    ],
    images: [
      {
        src: './images/product-orthotic-insole.jpg',
        fallback: './images/product-orthotic-insole.jpg',
        alt: 'Everyday cushioning comfort inserts in warm tan and espresso palette',
      },
      {
        src: './images/orthotics-hero.jpg',
        fallback: './images/orthotics-hero.jpg',
        alt: 'Layered espresso and latte cushioning pad alongside sculpted cork footbeds',
      },
    ],
    description:
      'Low-profile, multi-layer cushioning pads created for soft everyday comfort across loafers, flats, dress shoes, and walking sneakers where subtle padding makes all the difference.',
    highlights: [
      'Multi-density memory cushioning layers',
      'Slim, low-bulk silhouette fits sleeker shoes',
      'Breathable warm neutral top finish',
      'Easy to transfer between favorite pairs',
    ],
    materials: 'Layered open-cell comfort foam and soft brushed microfiber-leather lining.',
    supportNotes: 'Gentle shock absorption and plush underfoot feel for daily standing and walking.',
    fitNotes: 'Ideal for narrow-to-wide dress and casual footwear with moderate interior depth.',
    careNotes: 'Hand wipe with a lightly damp cloth and air dry.',
  },
  {
    id: 'prod-11',
    slug: 'birkenstock-classic-leather-slide',
    brand: 'Birkenstock',
    name: 'Classic Leather Buckle Sandals',
    subtitle: 'Smooth espresso leather footbed sandal (Sample)',
    price: 150,
    category: 'comfort-shoes',
    collections: ['comfort-shoes'],
    availability: 'Sample In Stock',
    featured: false,
    isFootwear: true,
    widths: ['Narrow', 'Medium'],
    widthLabel: 'Narrow – Medium',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: [
      { name: 'Oiled Espresso', hex: '#4B3224', imageIndex: 0 },
      { name: 'Warm Taupe', hex: '#8F7D6D', imageIndex: 1 },
    ],
    images: [
      {
        src: 'https://images.pexels.com/photos/32900824/pexels-photo-32900824.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-birkenstock.jpg',
        alt: 'Minimalist brown leather buckle sandals photographed inside an airy tiled room',
      },
      {
        src: './images/product-birkenstock.jpg',
        fallback: './images/product-birkenstock.jpg',
        alt: 'Two-strap contoured cork footbed sandals in warm studio lighting',
      },
    ],
    description:
      'A sleek, refined take on contoured warm-weather comfort, crafted with smooth leather straps and a natural cork footbed that softens gently with every outing.',
    highlights: [
      'Signature anatomical cork-latex footbed',
      'Smooth natural leather straps that develop rich patina',
      'Adjustable metal pin buckles for secure fit',
      'Light and flexible everyday sole',
    ],
    materials: 'Upper: Smooth oiled leather. Footbed: Natural cork-latex with suede liner. Sole: Flexible EVA.',
    supportNotes: 'Thoughtfully shaped arch and heel cradle for comfortable warm-weather walking.',
    fitNotes: 'Offered in Narrow and Medium sample fits.',
    careNotes: 'Wipe leather straps with a soft dry cloth and condition sparingly.',
  },
  {
    id: 'prod-12',
    slug: 'new-balance-everyday-path-walker',
    brand: 'New Balance',
    name: 'Everyday Cushion Path Walker',
    subtitle: 'Supportive wide-width suede walking trainer (Sample)',
    price: 165,
    category: 'wide-extra-wide',
    collections: ['walking-shoes', 'wide-extra-wide'],
    availability: 'Sample In Stock',
    featured: false,
    isFootwear: true,
    widths: ['Medium', 'Wide', 'Extra Wide'],
    widthLabel: 'Medium – Extra Wide',
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '11', '12', '13'],
    colors: [
      { name: 'Latte Beige', hex: '#C9AD91', imageIndex: 0 },
      { name: 'Warm Sand', hex: '#E5D4C0', imageIndex: 1 },
    ],
    images: [
      {
        src: 'https://images.pexels.com/photos/19301070/pexels-photo-19301070.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
        fallback: './images/product-newbalance.jpg',
        alt: 'Detailed view of a beige walking sneaker on a natural stone gravel path',
      },
      {
        src: './images/product-newbalance.jpg',
        fallback: './images/product-newbalance.jpg',
        alt: 'Studio profile of neutral warm sand suede walking sneakers',
      },
    ],
    description:
      'Built for smooth morning walks, city errands, and travel comfort. Combines responsive cushioning with extra-width sizing and durable rubber traction.',
    highlights: [
      'Available through Extra Wide (4E) sample fit',
      'Responsive foam cushioning for steady daily walks',
      'Neutral earth-tone suede and textile upper',
      'Non-marking rubber outsole with dependable grip',
    ],
    materials: 'Upper: Neutral suede & breathable textile. Midsole: Cushioned EVA. Outsole: Durable traction rubber.',
    supportNotes: 'Balanced, forgiving stride cushioning tailored for flat pathways and daily standing.',
    fitNotes: 'Generous forefoot sizing in Medium, Wide, and Extra Wide options.',
    careNotes: 'Brush off dry dust after outdoor walks and air dry at room temperature.',
  },
];

export const FEATURED_BRANDS: FeaturedBrand[] = [
  {
    id: 'birkenstock',
    name: 'Birkenstock',
    tagline: 'Iconic comfort and thoughtfully designed footbeds.',
    description:
      'Renowned for contoured natural cork-latex footbeds, supple leathers, and enduring silhouettes crafted for natural everyday movement.',
    image: './images/product-birkenstock.jpg',
    fallback: './images/product-birkenstock.jpg',
    originNote: 'Contoured Footbed Classics',
  },
  {
    id: 'mephisto',
    name: 'Mephisto',
    tagline: 'Premium craftsmanship and comfort-focused footwear.',
    description:
      'Elevated European-style walking shoes and loafers marrying rich full-grain leathers, fine stitching, and refined cushioning.',
    image: './images/product-mephisto.jpg',
    fallback: './images/product-mephisto.jpg',
    originNote: 'Artisan Leather Footwear',
  },
  {
    id: 'new-balance',
    name: 'New Balance',
    tagline: 'Performance-inspired footwear for everyday movement.',
    description:
      'Celebrated for dependable walking cushioning, balanced support, and broad width availability ranging from narrow to extra wide.',
    image: './images/product-newbalance.jpg',
    fallback: './images/product-newbalance.jpg',
    originNote: 'Extended-Width Walking',
  },
];

/**
 * Representative directory of 20+ additional comfort footwear & orthotic labels.
 * Replace or customize to reflect exact in-store brand assortment.
 */
export const ADDITIONAL_BRANDS: AdditionalBrand[] = [
  { name: 'Finn Comfort', focus: 'European Craft', widthsSummary: 'Medium – Wide' },
  { name: 'Naot', focus: 'Comfort Footwear', widthsSummary: 'Narrow – Wide' },
  { name: 'SAS', focus: 'Comfort Footwear', widthsSummary: 'Narrow – Extra Wide' },
  { name: 'Superfeet', focus: 'Orthotics & Insoles', widthsSummary: 'All Profiles' },
  { name: 'Aetrex', focus: 'Orthotics & Insoles', widthsSummary: 'Medium – Extra Wide' },
  { name: 'Dansko', focus: 'Comfort Footwear', widthsSummary: 'Medium – Wide' },
  { name: 'Vionic', focus: 'Comfort Footwear', widthsSummary: 'Medium – Wide' },
  { name: 'Brooks', focus: 'Walking & Athletic', widthsSummary: 'Narrow – Extra Wide' },
  { name: 'HOKA', focus: 'Walking & Athletic', widthsSummary: 'Medium – Extra Wide' },
  { name: 'ECCO', focus: 'European Craft', widthsSummary: 'Medium – Wide' },
  { name: 'Clarks', focus: 'Comfort Footwear', widthsSummary: 'Narrow – Wide' },
  { name: 'Pikolinos', focus: 'European Craft', widthsSummary: 'Medium' },
  { name: 'Waldläufer', focus: 'European Craft', widthsSummary: 'Wide – Extra Wide' },
  { name: 'Ara', focus: 'European Craft', widthsSummary: 'Medium – Wide' },
  { name: 'Gabor', focus: 'European Craft', widthsSummary: 'Medium – Wide' },
  { name: 'Josef Seibel', focus: 'European Craft', widthsSummary: 'Medium – Wide' },
  { name: 'Rieker', focus: 'Comfort Footwear', widthsSummary: 'Medium – Wide' },
  { name: 'Think!', focus: 'European Craft', widthsSummary: 'Medium' },
  { name: 'PowerStep', focus: 'Orthotics & Insoles', widthsSummary: 'All Profiles' },
  { name: 'Pedag', focus: 'Orthotics & Insoles', widthsSummary: 'All Profiles' },
  { name: 'Spenco', focus: 'Orthotics & Insoles', widthsSummary: 'All Profiles' },
  { name: 'Calder Atelier', focus: 'Orthotics & Insoles', widthsSummary: 'All Profiles' },
];

export const EDITORIAL_STORIES: EditorialStory[] = [
  {
    id: 'story-1',
    number: '01',
    eyebrow: 'Daily Rhythm',
    title: 'Made for Every Day',
    excerpt:
      'From quiet morning errands to unhurried afternoon walks, thoughtful cushioning and breathable natural materials bring calm to the hours you spend on your feet.',
    image: './images/editorial-walking.jpg',
    fallback: './images/editorial-walking.jpg',
    targetCategory: 'walking-shoes',
    cta: 'Explore Walking Styles',
  },
  {
    id: 'story-2',
    number: '02',
    eyebrow: 'Material & Craft',
    title: 'Support Beyond the Ordinary',
    excerpt:
      'Beneath supple leather uppers and refined silhouettes sits the foundation that matters most: sculpted cork footbeds, contoured arch inserts, and balanced stability.',
    image:
      'https://images.pexels.com/photos/40490742/pexels-photo-40490742.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fallback: './images/orthotics-hero.jpg',
    targetCategory: 'orthotics',
    targetPage: 'orthotics',
    cta: 'Discover Orthotics',
  },
  {
    id: 'story-3',
    number: '03',
    eyebrow: 'Individual Proportion',
    title: 'Find the Fit That Feels Right',
    excerpt:
      'No two feet share the same shape or volume. Exploring narrow, medium, wide, and extra-wide silhouettes makes discovering genuine, uncrowded comfort feel effortless.',
    image:
      'https://images.pexels.com/photos/40016574/pexels-photo-40016574.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    fallback: './images/boutique-interior.jpg',
    targetCategory: 'wide-extra-wide',
    cta: 'Shop Extended Widths',
  },
];

/**
 * Sample placeholder testimonials for layout demonstration only.
 * Explicitly labeled in UI as sample placeholder copy — not verified customer reviews.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'test-1',
    name: 'Customer Name Placeholder A.',
    location: 'Sample Review · Wide Width Fit',
    rating: 5,
    quote:
      'Finding stylish walking shoes in a true wide width used to take weeks. Having curated brands, clear width choices, and supportive inserts all in one calm place made shopping effortless.',
    productRef: 'Mephisto Leather Walking Shoes',
    label: 'Sample Placeholder Testimonial',
  },
  {
    id: 'test-2',
    name: 'Customer Name Placeholder B.',
    location: 'Sample Review · Everyday Comfort',
    rating: 5,
    quote:
      'I spend most of my day walking and standing, and pairing cushioned sneakers with contoured arch support insoles transformed how comfortable my evenings feel.',
    productRef: 'Premium Arch Support Insoles',
    label: 'Sample Placeholder Testimonial',
  },
  {
    id: 'test-3',
    name: 'Customer Name Placeholder C.',
    location: 'Sample Review · Narrow to Extra-Wide Selection',
    rating: 5,
    quote:
      'Rarely does a comfort footwear boutique feel this refined. Every detail — from the classic leather tones to the thoughtful fit guidance — reflects genuine care for quality.',
    productRef: 'Birkenstock Arizona Suede Sandals',
    label: 'Sample Placeholder Testimonial',
  },
];

export const ALL_PRODUCT_BRANDS: string[] = Array.from(
  new Set(SAMPLE_PRODUCTS.map((p) => p.brand))
).sort((a, b) => {
  const priority = ['Birkenstock', 'Mephisto', 'New Balance'];
  const ia = priority.indexOf(a);
  const ib = priority.indexOf(b);
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1;
  if (ib !== -1) return 1;
  return a.localeCompare(b);
});
