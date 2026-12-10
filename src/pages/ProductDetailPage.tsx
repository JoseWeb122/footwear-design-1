import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
} from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ShoeWidth } from '../types/store';
import { cn } from '../utils/cn';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const {
    activeProductSlug,
    navigateToPage,
    navigateToCollection,
    navigateToInfo,
    addToCart,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const product = useMemo(
    () =>
      SAMPLE_PRODUCTS.find((p) => p.slug === activeProductSlug) ||
      SAMPLE_PRODUCTS[0],
    [activeProductSlug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState<number | null>(0);
  const [selectedWidth, setSelectedWidth] = useState<ShoeWidth | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('highlights');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColorIdx(product.colors.length === 1 ? 0 : null);
    setSelectedWidth(product.widths.length === 1 ? product.widths[0] : null);
    setSelectedSize(null);
    setQuantity(1);
    setValidationError(null);
    setOpenAccordion('highlights');
  }, [product]);

  const relatedProducts = useMemo(() => {
    const others = SAMPLE_PRODUCTS.filter((p) => p.id !== product.id);
    const sameCategory = others.filter((p) => p.category === product.category);
    const rest = others.filter((p) => p.category !== product.category);
    return [...sameCategory, ...rest].slice(0, 4);
  }, [product]);

  const activeImage = product.images[activeImageIdx] || product.images[0];
  const selectedColor =
    selectedColorIdx !== null ? product.colors[selectedColorIdx] : null;
  const wishlisted = isWishlisted(product.id);

  const missingOptions: string[] = [];
  if (!selectedColor) missingOptions.push('Color');
  if (!selectedWidth) missingOptions.push('Width');
  if (!selectedSize) missingOptions.push('Size');
  const isReadyToAdd = missingOptions.length === 0;

  const handleAddToBag = () => {
    if (!isReadyToAdd || !selectedColor || !selectedWidth || !selectedSize) {
      setValidationError(
        `Please select ${missingOptions.join(', ')} before adding this item to your bag.`
      );
      return;
    }
    setValidationError(null);
    addToCart({
      product,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      width: selectedWidth,
      size: selectedSize,
      quantity,
      openDrawer: true,
    });
  };

  const accordionItems = [
    {
      id: 'highlights',
      title: 'Key Comfort Highlights',
      content: (
        <ul className="space-y-2 text-sm text-[#614B40]">
          {product.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A8754E]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'materials',
      title: 'Materials & Craftsmanship',
      content: (
        <p className="text-sm leading-relaxed text-[#614B40]">
          {product.materials}
        </p>
      ),
    },
    {
      id: 'support',
      title: 'Support & Cushioning',
      content: (
        <p className="text-sm leading-relaxed text-[#614B40]">
          {product.supportNotes}
        </p>
      ),
    },
    {
      id: 'fit',
      title: 'Fit & Width Guidance',
      content: (
        <p className="text-sm leading-relaxed text-[#614B40]">
          {product.fitNotes}
        </p>
      ),
    },
    {
      id: 'care',
      title: 'Care & Demo Notes',
      content: (
        <div className="space-y-2 text-sm leading-relaxed text-[#614B40]">
          <p>{product.careNotes}</p>
          <p className="text-xs text-[#A99583]">
            Sample catalog representation — pricing, sizing, and stock details
            are illustrative front-end placeholders.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 pt-8 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#614B40]"
        >
          <button
            type="button"
            onClick={() => navigateToPage('home')}
            className="hover:text-[#38251E]"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigateToCollection({ category: 'all' })}
            className="hover:text-[#38251E]"
          >
            Shop All
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigateToCollection({ brand: product.brand })}
            className="hover:text-[#38251E]"
          >
            {product.brand}
          </button>
          <span>/</span>
          <span className="text-[#38251E]">{product.name}</span>
        </nav>

        {/* Product Main Layout */}
        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Image Gallery & Thumbnails */}
          <div className="lg:col-span-7">
            <div className="aspect-[5/4] w-full overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0]">
              <EditorialImage
                src={activeImage.src}
                fallback={activeImage.fallback}
                alt={activeImage.alt}
                loading="eager"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Select gallery view ${idx + 1}`}
                    className={cn(
                      'aspect-[5/4] overflow-hidden border bg-[#F1EAE0] transition-all',
                      idx === activeImageIdx
                        ? 'border-[#38251E] opacity-100 ring-1 ring-[#38251E]'
                        : 'border-[#38251E]/12 opacity-65 hover:opacity-100'
                    )}
                  >
                    <EditorialImage
                      src={img.src}
                      fallback={img.fallback}
                      alt={img.alt}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Variant Selection */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigateToCollection({ brand: product.brand })}
                className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#A8754E] hover:text-[#38251E]"
              >
                {product.brand}
              </button>
              <span className="border border-[#38251E]/15 bg-[#F1EAE0] px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase text-[#614B40]">
                {product.availability}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-4xl sm:text-[42px] font-light leading-[1.12] text-[#38251E]">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-[#614B40]">{product.subtitle}</p>

            <div className="mt-5 flex items-baseline gap-3 border-b border-[#38251E]/10 pb-5">
              <span className="font-serif text-3xl tabular-nums text-[#38251E]">
                ${product.price.toFixed(0)}
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#A99583]">
                Sample Price · Editable
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#614B40]">
              {product.description}
            </p>

            {/* 1. Color Selection */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                  Color <span className="text-[#A8754E]">*</span>
                </p>
                <span className="text-xs text-[#614B40]">
                  {selectedColor ? (
                    <span className="inline-flex items-center gap-1 font-medium text-[#38251E]">
                      <Check className="h-3 w-3 text-[#A8754E]" />
                      {selectedColor.name}
                    </span>
                  ) : (
                    'Required — select color'
                  )}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((color, idx) => {
                  const active = selectedColorIdx === idx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        setValidationError(null);
                        if (typeof color.imageIndex === 'number') {
                          setActiveImageIdx(color.imageIndex);
                        }
                      }}
                      className={cn(
                        'inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-all',
                        active
                          ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                          : 'border-[#38251E]/20 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]'
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Width Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                  Width <span className="text-[#A8754E]">*</span>
                </p>
                <span className="text-xs text-[#614B40]">
                  {selectedWidth ? (
                    <span className="inline-flex items-center gap-1 font-medium text-[#38251E]">
                      <Check className="h-3 w-3 text-[#A8754E]" />
                      {selectedWidth}
                    </span>
                  ) : (
                    'Required — select width'
                  )}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {product.widths.map((w) => {
                  const active = selectedWidth === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() => {
                        setSelectedWidth(w);
                        setValidationError(null);
                      }}
                      aria-pressed={active}
                      className={cn(
                        'border px-3 py-2.5 text-center text-[11px] font-medium tracking-[0.1em] uppercase transition-all',
                        active
                          ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                          : 'border-[#38251E]/20 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]'
                      )}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                  Size <span className="text-[#A8754E]">*</span>
                </p>
                <button
                  type="button"
                  onClick={() => navigateToInfo('size-guide')}
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.08em] text-[#A8754E] underline underline-offset-4 hover:text-[#38251E]"
                >
                  <Ruler className="h-3 w-3" />
                  <span>Size &amp; Fit Guide</span>
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setSelectedSize(sz);
                        setValidationError(null);
                      }}
                      aria-pressed={active}
                      className={cn(
                        'min-w-[54px] border px-3 py-2.5 text-xs tabular-nums transition-all',
                        active
                          ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                          : 'border-[#38251E]/20 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]'
                      )}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Required Options Prompt / Validation Alert */}
            {validationError && (
              <div
                role="alert"
                className="mt-5 border border-[#A8754E] bg-[#E5D4C0]/45 px-4 py-2.5 text-xs font-medium text-[#38251E]"
              >
                {validationError}
              </div>
            )}

            {/* Quantity & Primary Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center justify-between border border-[#38251E]/25 bg-[#F8F4ED] sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3.5 text-[#38251E] hover:bg-[#E5D4C0]/40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3.5 text-[#38251E] hover:bg-[#E5D4C0]/40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                aria-disabled={!isReadyToAdd}
                className={cn(
                  'inline-flex flex-1 items-center justify-center gap-2.5 px-6 py-4 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors',
                  isReadyToAdd
                    ? 'bg-[#38251E] text-[#F8F4ED] hover:bg-[#241713]'
                    : 'cursor-not-allowed border border-[#38251E]/20 bg-[#E5D4C0]/70 text-[#38251E]/65'
                )}
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {isReadyToAdd
                    ? `Add to Bag — $${(product.price * quantity).toFixed(0)}`
                    : `Select ${missingOptions.join(' & ')}`}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              className={cn(
                'mt-3 flex w-full items-center justify-center gap-2 border py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors',
                wishlisted
                  ? 'border-[#38251E] bg-[#F1EAE0] text-[#38251E]'
                  : 'border-[#38251E]/20 text-[#38251E] hover:border-[#38251E]'
              )}
            >
              <Heart
                className="h-3.5 w-3.5"
                strokeWidth={1.5}
                fill={wishlisted ? 'currentColor' : 'none'}
              />
              <span>
                {wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </span>
            </button>

            {/* Product Details Accordion */}
            <div className="mt-10 divide-y divide-[#38251E]/12 border-y border-[#38251E]/12">
              {accordionItems.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? '' : item.id)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left"
                    >
                      <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#38251E]">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-[#A8754E] transition-transform duration-300',
                          isOpen && 'rotate-180'
                        )}
                      />
                    </button>
                    {isOpen && <div className="pb-5">{item.content}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 border-t border-[#38251E]/10 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                Thoughtfully Paired
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#38251E]">
                Related Styles &amp; Support
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
