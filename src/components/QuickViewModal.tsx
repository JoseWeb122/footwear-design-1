import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Heart, Minus, Plus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ShoeWidth } from '../types/store';
import { cn } from '../utils/cn';
import { EditorialImage } from './EditorialImage';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    isWishlisted,
    toggleWishlist,
    navigateToProduct,
  } = useStore();

  const overlayRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedWidth, setSelectedWidth] = useState<ShoeWidth | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!quickViewProduct) return;
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setSelectedWidth(
      quickViewProduct.widths.length === 1 ? quickViewProduct.widths[0] : null
    );
    setSelectedSize(null);
    setQuantity(1);
    setValidationMsg(null);

    document.body.style.overflow = 'hidden';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: gsap.Context | undefined;
    if (!reduced && overlayRef.current && dialogRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
        gsap.fromTo(
          dialogRef.current,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleAnimatedClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quickViewProduct]);

  const handleAnimatedClose = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !overlayRef.current || !dialogRef.current) {
      closeQuickView();
      return;
    }
    gsap.to(dialogRef.current, {
      opacity: 0,
      y: 14,
      duration: 0.22,
      ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.24,
      ease: 'power2.in',
      onComplete: closeQuickView,
    });
  };

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const activeImg = product.images[activeImageIdx] || product.images[0];
  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];
  const wishlisted = isWishlisted(product.id);
  const canAdd = Boolean(selectedColor && selectedWidth && selectedSize);

  const handleAddToBag = () => {
    if (!selectedWidth && !selectedSize) {
      setValidationMsg('Please select both a width and size before adding to bag.');
      return;
    }
    if (!selectedWidth) {
      setValidationMsg('Please select your preferred width.');
      return;
    }
    if (!selectedSize) {
      setValidationMsg('Please select your size.');
      return;
    }
    setValidationMsg(null);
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        ref={overlayRef}
        onClick={handleAnimatedClose}
        className="fixed inset-0 bg-[#241713]/65 backdrop-blur-xs"
      />

      <div
        ref={dialogRef}
        className="relative z-10 grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#38251E]/15 bg-[#F8F4ED] text-[#38251E] shadow-[0_32px_80px_rgba(36,23,19,0.3)] md:grid-cols-12"
      >
        <button
          type="button"
          onClick={handleAnimatedClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15 bg-[#F8F4ED]/90 text-[#38251E] transition-colors hover:bg-[#38251E] hover:text-[#F8F4ED]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {/* Left Image Gallery */}
        <div className="flex flex-col justify-between bg-[#F1EAE0] p-5 sm:p-6 md:col-span-6">
          <div className="aspect-[5/4] w-full overflow-hidden bg-[#E5D4C0]/30">
            <EditorialImage
              src={activeImg.src}
              fallback={activeImg.fallback}
              alt={activeImg.alt}
              loading="eager"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-2.5">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={cn(
                    'h-16 w-20 overflow-hidden border transition-all',
                    idx === activeImageIdx
                      ? 'border-[#38251E] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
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

        {/* Right Details & Required Option Selection */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
              {product.brand} · {product.availability}
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-[#38251E]">
              {product.name}
            </h2>
            <p className="mt-2 text-base font-normal tabular-nums text-[#38251E]">
              ${product.price.toFixed(0)}
              <span className="ml-2 text-[11px] tracking-[0.12em] uppercase text-[#A99583]">
                Sample Price
              </span>
            </p>

            <p className="mt-4 text-xs leading-relaxed text-[#614B40]">
              {product.description}
            </p>

            {/* Color */}
            <div className="mt-5 border-t border-[#38251E]/10 pt-4">
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                Color:{' '}
                <span className="font-normal text-[#614B40]">
                  {selectedColor.name}
                </span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      if (typeof color.imageIndex === 'number') {
                        setActiveImageIdx(color.imageIndex);
                      }
                    }}
                    className={cn(
                      'flex h-7 w-7 items-center justify-center rounded-full border transition-all',
                      idx === selectedColorIdx
                        ? 'border-[#38251E] p-[3px]'
                        : 'border-[#38251E]/25 p-[1px] hover:border-[#38251E]'
                    )}
                    title={color.name}
                    aria-label={color.name}
                  >
                    <span
                      className="h-full w-full rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Width */}
            <div className="mt-4">
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                Width <span className="text-[#A8754E]">*</span>:{' '}
                <span className="font-normal text-[#614B40]">
                  {selectedWidth || 'Select width'}
                </span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.widths.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      setSelectedWidth(w);
                      setValidationMsg(null);
                    }}
                    className={cn(
                      'border px-3 py-1.5 text-[11px] tracking-[0.1em] uppercase transition-colors',
                      selectedWidth === w
                        ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                        : 'border-[#38251E]/20 text-[#38251E] hover:border-[#38251E]'
                    )}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-4">
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                Size <span className="text-[#A8754E]">*</span>:{' '}
                <span className="font-normal text-[#614B40]">
                  {selectedSize || 'Select size'}
                </span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setSelectedSize(sz);
                      setValidationMsg(null);
                    }}
                    className={cn(
                      'min-w-[44px] border px-2.5 py-1.5 text-xs tabular-nums transition-colors',
                      selectedSize === sz
                        ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                        : 'border-[#38251E]/20 text-[#38251E] hover:border-[#38251E]'
                    )}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {validationMsg && (
              <p
                role="alert"
                className="mt-3 text-xs font-medium text-[#A8754E]"
              >
                {validationMsg}
              </p>
            )}
          </div>

          <div className="mt-6 space-y-3 border-t border-[#38251E]/10 pt-5">
            <div className="flex items-stretch gap-2.5">
              {/* Quantity */}
              <div className="flex items-center border border-[#38251E]/25">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-3 text-[#38251E] hover:bg-[#E5D4C0]/40"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[30px] text-center text-xs tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 py-3 text-[#38251E] hover:bg-[#E5D4C0]/40"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className={cn(
                  'flex-1 px-5 py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors',
                  canAdd
                    ? 'bg-[#38251E] text-[#F8F4ED] hover:bg-[#241713]'
                    : 'border border-[#38251E]/25 bg-[#E5D4C0]/60 text-[#38251E]/70 hover:bg-[#E5D4C0]'
                )}
              >
                {canAdd ? 'Add to Bag' : 'Select Width & Size'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                }
                className={cn(
                  'inline-flex w-11 items-center justify-center border transition-colors',
                  wishlisted
                    ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                    : 'border-[#38251E]/25 text-[#38251E] hover:border-[#38251E]'
                )}
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateToProduct(product.slug)}
              className="editorial-link pt-1 text-[11px] font-medium tracking-[0.16em] uppercase text-[#A8754E] hover:text-[#38251E]"
            >
              <span>View Full Product Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
