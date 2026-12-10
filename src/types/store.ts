export type ShoeWidth = 'Narrow' | 'Medium' | 'Wide' | 'Extra Wide';

export type CategorySlug =
  | 'all'
  | 'comfort-shoes'
  | 'walking-shoes'
  | 'orthotics'
  | 'wide-extra-wide';

export type OrthoticSubcategory =
  | 'arch-supports'
  | 'orthotic-insoles'
  | 'everyday-cushioning';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc';

export type PageName =
  | 'home'
  | 'shop'
  | 'product'
  | 'orthotics'
  | 'brands'
  | 'about'
  | 'wishlist'
  | 'checkout'
  | 'info';

export type InfoPageSlug =
  | 'contact'
  | 'shipping'
  | 'returns'
  | 'faq'
  | 'size-guide'
  | 'privacy'
  | 'terms';

export interface ProductColor {
  name: string;
  hex: string;
  /** Optional subtle visual tint/filter on preview */
  imageIndex?: number;
}

export interface ProductImage {
  src: string;
  fallback: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  subtitle: string;
  /** Sample editable price in USD */
  price: number;
  category: Exclude<CategorySlug, 'all'>;
  /** Additional collection memberships (e.g., wide-extra-wide) */
  collections: Exclude<CategorySlug, 'all'>[];
  orthoticSubcategory?: OrthoticSubcategory;
  /** Editable stock note */
  availability: 'Sample In Stock' | 'Limited Sample Sizes' | 'Made to Order (Sample)';
  featured: boolean;
  isFootwear: boolean;
  widths: ShoeWidth[];
  widthLabel: string;
  sizes: string[];
  colors: ProductColor[];
  images: ProductImage[];
  description: string;
  highlights: string[];
  materials: string;
  supportNotes: string;
  fitNotes: string;
  careNotes: string;
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  fallback: string;
  cta: string;
}

export interface FeaturedBrand {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  fallback: string;
  originNote: string;
}

export interface AdditionalBrand {
  name: string;
  focus: 'Comfort Footwear' | 'Walking & Athletic' | 'Orthotics & Insoles' | 'European Craft';
  widthsSummary: string;
}

export interface WidthOptionMeta {
  id: ShoeWidth;
  code: string;
  title: string;
  shortNote: string;
  description: string;
  forefootScale: number;
  idealFor: string;
}

export interface SampleTestimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  productRef: string;
  label: string;
}

export interface EditorialStory {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  excerpt: string;
  image: string;
  fallback: string;
  targetCategory: CategorySlug;
  targetPage?: PageName;
  cta: string;
}

export interface CartItem {
  key: string;
  productId: string;
  colorName: string;
  colorHex: string;
  width: ShoeWidth;
  size: string;
  quantity: number;
}

export interface FilterState {
  search: string;
  category: CategorySlug;
  brand: string; // 'All' or specific brand name
  widths: ShoeWidth[];
  maxPrice: number;
  minPrice: number;
  orthoticSubcategory: OrthoticSubcategory | 'all';
  sortBy: SortOption;
}

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}
