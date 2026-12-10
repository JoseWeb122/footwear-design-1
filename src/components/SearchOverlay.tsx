import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Search, X } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

const POPULAR_TERMS = [
  'Birkenstock',
  'Mephisto',
  'New Balance',
  'Extra Wide',
  'Orthotic',
  'Loafers',
];

export const SearchOverlay: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    navigateToProduct,
    navigateToCollection,
  } = useStore();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: gsap.Context | undefined;
    if (!reduced && panelRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: -18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      });
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      ctx?.revert();
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_PRODUCTS.slice(0, 4);
    return SAMPLE_PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.brand,
        p.subtitle,
        p.description,
        p.category.replace('-', ' '),
        p.widthLabel,
        ...p.widths,
        ...p.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToCollection({ search: query.trim() });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      className="fixed inset-0 z-[80] flex flex-col"
    >
      <div
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-[#241713]/60 backdrop-blur-xs"
      />

      <div
        ref={panelRef}
        className="relative z-10 max-h-[88vh] w-full overflow-y-auto border-b border-[#38251E]/15 bg-[#F8F4ED] text-[#38251E] shadow-2xl"
      >
        <div className="mx-auto max-w-[1280px] px-6 py-8 sm:px-10 sm:py-12">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
              Search Sample Catalog
            </p>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15 transition-colors hover:bg-[#38251E] hover:text-[#F8F4ED]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5">
            <div className="flex items-center border-b border-[#38251E] pb-3">
              <Search
                className="mr-4 h-5 w-5 shrink-0 text-[#A8754E]"
                strokeWidth={1.4}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by brand, style, width (e.g. Extra Wide), or orthotics..."
                className="w-full bg-transparent font-serif text-2xl sm:text-3xl text-[#38251E] placeholder:text-[#A99583] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mr-3 text-xs tracking-[0.14em] uppercase text-[#614B40] hover:text-[#38251E]"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#38251E] px-5 py-2.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[#F8F4ED] hover:bg-[#241713]"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* Popular Quick Searches */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] tracking-[0.18em] uppercase text-[#614B40]">
              Popular:
            </span>
            {POPULAR_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-[#38251E]/15 bg-[#F1EAE0] px-3 py-1 text-xs text-[#38251E] transition-colors hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#F8F4ED]"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-9">
            <div className="flex items-center justify-between border-b border-[#38251E]/10 pb-3">
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                {query.trim()
                  ? `${matches.length} ${
                      matches.length === 1 ? 'Result' : 'Results'
                    } for “${query.trim()}”`
                  : 'Curated Highlights'}
              </p>
              {matches.length > 0 && query.trim() && (
                <button
                  type="button"
                  onClick={() => navigateToCollection({ search: query.trim() })}
                  className="editorial-link text-[11px] font-medium tracking-[0.16em] uppercase text-[#A8754E]"
                >
                  <span>Open in Shop All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-serif text-2xl text-[#38251E]">
                  No sample products matched “{query.trim()}”.
                </p>
                <p className="mt-2 text-xs text-[#614B40]">
                  Try searching for a brand like Birkenstock, Mephisto, or New
                  Balance, or filter by width such as Wide or Extra Wide.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="btn-outline-espresso px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase"
                  >
                    Reset Search
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToCollection({ category: 'all' })}
                    className="btn-espresso px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase"
                  >
                    Browse All Products
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {matches.slice(0, 4).map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => navigateToProduct(product.slug)}
                    className="group text-left"
                  >
                    <div className="aspect-[5/4] w-full overflow-hidden border border-[#38251E]/8 bg-[#F1EAE0]">
                      <EditorialImage
                        src={product.images[0].src}
                        fallback={product.images[0].fallback}
                        alt={product.images[0].alt}
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-[10px] font-medium tracking-[0.16em] uppercase text-[#A8754E]">
                      {product.brand} · {product.widthLabel}
                    </p>
                    <p className="mt-0.5 font-serif text-lg text-[#38251E] group-hover:text-[#A8754E]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs tabular-nums text-[#614B40]">
                      ${product.price.toFixed(0)}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
