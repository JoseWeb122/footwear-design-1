import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { SAMPLE_PRODUCTS, STORE_CONFIG } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    navigateToPage,
    navigateToCollection,
    navigateToProduct,
  } = useStore();

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    document.body.style.overflow = 'hidden';

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: gsap.Context | undefined;
    if (!reduced && overlayRef.current && panelRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
        gsap.fromTo(
          panelRef.current,
          { x: '100%' },
          {
            x: '0%',
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      ctx?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen]);

  const handleClose = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !overlayRef.current || !panelRef.current) {
      setIsCartOpen(false);
      return;
    }
    gsap.to(panelRef.current, {
      x: '100%',
      duration: 0.3,
      ease: 'power2.in',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => setIsCartOpen(false),
    });
  };

  if (!isCartOpen) return null;

  const threshold = STORE_CONFIG.freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, threshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / threshold) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-[80] flex justify-end"
    >
      <div
        ref={overlayRef}
        onClick={handleClose}
        className="fixed inset-0 bg-[#241713]/60 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F4ED] text-[#38251E] shadow-[-20px_0_60px_rgba(36,23,19,0.22)]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#38251E]/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#A8754E]" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl font-normal">
              Shopping Bag{' '}
              <span className="font-sans text-xs tracking-[0.12em] text-[#614B40] tabular-nums">
                ({cartCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15 text-[#38251E] transition-colors hover:bg-[#38251E] hover:text-[#F8F4ED]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Complimentary Shipping Progress (Sample Threshold) */}
        {cart.length > 0 && (
          <div className="border-b border-[#38251E]/10 bg-[#F1EAE0] px-6 py-3.5">
            <p className="text-[11px] tracking-[0.06em] text-[#38251E]">
              {remainingForFreeShipping === 0
                ? 'Your demo bag qualifies for complimentary standard shipping.'
                : `Add $${remainingForFreeShipping.toFixed(0)} more for complimentary standard shipping (sample offer).`}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#38251E]/15">
              <div
                className="h-full bg-[#A8754E] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items or Empty State */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#38251E]/15 bg-[#F1EAE0]">
                <ShoppingBag
                  className="h-6 w-6 text-[#A8754E]"
                  strokeWidth={1.25}
                />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#38251E]">
                Your bag is currently empty.
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#614B40]">
                Explore our curated collection of comfort footwear, supportive
                orthotics, and extended width options.
              </p>
              <button
                type="button"
                onClick={() => navigateToCollection({ category: 'all' })}
                className="btn-espresso mt-7 px-7 py-3 text-[11px] font-medium tracking-[0.18em] uppercase"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#38251E]/10">
              {cart.map((item) => {
                const product = SAMPLE_PRODUCTS.find(
                  (p) => p.id === item.productId
                );
                if (!product) return null;
                const img = product.images[0];
                return (
                  <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                    <button
                      type="button"
                      onClick={() => navigateToProduct(product.slug)}
                      className="h-24 w-28 shrink-0 overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0]"
                    >
                      <EditorialImage
                        src={img.src}
                        fallback={img.fallback}
                        alt={img.alt}
                      />
                    </button>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#A8754E]">
                            {product.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#A99583] transition-colors hover:text-[#38251E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToProduct(product.slug)}
                          className="mt-0.5 block text-left font-serif text-lg leading-snug text-[#38251E] hover:text-[#A8754E]"
                        >
                          {product.name}
                        </button>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[#614B40]">
                          <span className="inline-flex items-center gap-1">
                            <span
                              className="inline-block h-2 w-2 rounded-full border border-black/15"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            {item.colorName}
                          </span>
                          <span>·</span>
                          <span>{item.width}</span>
                          <span>·</span>
                          <span>Size {item.size}</span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#38251E]/20">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease item quantity"
                            className="px-2.5 py-1.5 text-[#38251E] hover:bg-[#E5D4C0]/40"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase item quantity"
                            className="px-2.5 py-1.5 text-[#38251E] hover:bg-[#E5D4C0]/40"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <p className="text-sm font-medium tabular-nums text-[#38251E]">
                          ${(product.price * item.quantity).toFixed(0)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#38251E]/12 bg-[#F1EAE0] px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                Subtotal (Sample)
              </span>
              <span className="font-serif text-2xl tabular-nums text-[#38251E]">
                ${cartSubtotal.toFixed(0)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#614B40]">
              Front-end demo bag — no real payment or order transmission occurs.
            </p>

            <button
              type="button"
              onClick={() => navigateToPage('checkout')}
              className="btn-espresso mt-4 flex w-full items-center justify-center gap-2 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            >
              <span>Proceed to Demo Checkout</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
