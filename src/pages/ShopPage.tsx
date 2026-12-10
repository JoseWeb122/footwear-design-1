import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_PRODUCT_BRANDS,
  ALL_WIDTHS,
  CATEGORIES,
  ORTHOTIC_SUBCATEGORIES,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategorySlug, SortOption } from '../types/store';
import { cn } from '../utils/cn';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_TITLES: Record<CategorySlug, { title: string; subtitle: string }> = {
  all: {
    title: 'Shop All Comfort Footwear & Orthotics',
    subtitle:
      'Explore our full sample assortment of supportive shoes, walking sneakers, extended widths, and contoured insoles.',
  },
  'comfort-shoes': {
    title: 'Comfort Shoes',
    subtitle:
      'Everyday loafers, contoured sandals, and refined leather footwear designed for lasting ease.',
  },
  'walking-shoes': {
    title: 'Walking Shoes',
    subtitle:
      'Supportive sneakers and handcrafted leather walking styles crafted for effortless daily movement.',
  },
  orthotics: {
    title: 'Orthotics & Arch Supports',
    subtitle:
      'Contoured arch supports, full-length orthotic insoles, and layered everyday cushioning inserts.',
  },
  'wide-extra-wide': {
    title: 'Wide & Extra-Wide Shoes',
    subtitle:
      'More room across the forefoot, uncrowded toe boxes, and extra depth for a calm, unhurried fit.',
  },
};

export const ShopPage: React.FC = () => {
  const {
    filters,
    updateFilter,
    toggleWidthFilter,
    resetFilters,
    filteredProducts,
    activeFilterCount,
    navigateToPage,
  } = useStore();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const headingMeta = useMemo(() => {
    if (filters.brand !== 'All') {
      return {
        title: `${filters.brand} Collection`,
        subtitle: `Sample comfort footwear and support options by ${filters.brand}. Prices, widths, and availability are editable front-end placeholders.`,
      };
    }
    return CATEGORY_TITLES[filters.category] || CATEGORY_TITLES.all;
  }, [filters.brand, filters.category]);

  const filterPanelContent = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
          Category
        </h3>
        <ul className="mt-3.5 space-y-2">
          <li>
            <button
              type="button"
              onClick={() => {
                updateFilter('category', 'all');
                updateFilter('orthoticSubcategory', 'all');
              }}
              className={cn(
                'flex w-full items-center justify-between py-1 text-left text-sm transition-colors',
                filters.category === 'all'
                  ? 'font-medium text-[#38251E]'
                  : 'text-[#614B40] hover:text-[#38251E]'
              )}
            >
              <span>All Categories</span>
              {filters.category === 'all' && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#A8754E]" />
              )}
            </button>
          </li>
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat.slug;
            return (
              <li key={cat.slug}>
                <button
                  type="button"
                  onClick={() => {
                    updateFilter('category', cat.slug);
                    if (cat.slug !== 'orthotics') {
                      updateFilter('orthoticSubcategory', 'all');
                    }
                  }}
                  className={cn(
                    'flex w-full items-center justify-between py-1 text-left text-sm transition-colors',
                    active
                      ? 'font-medium text-[#38251E]'
                      : 'text-[#614B40] hover:text-[#38251E]'
                  )}
                >
                  <span>{cat.title}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A8754E]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Orthotics Subcategory if viewing Orthotics */}
      {filters.category === 'orthotics' && (
        <div className="border-t border-[#38251E]/10 pt-6">
          <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
            Support Type
          </h3>
          <div className="mt-3 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => updateFilter('orthoticSubcategory', 'all')}
              className={cn(
                'border px-3 py-2 text-left text-xs transition-colors',
                filters.orthoticSubcategory === 'all'
                  ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                  : 'border-[#38251E]/15 text-[#38251E] hover:border-[#38251E]'
              )}
            >
              All Support Types
            </button>
            {ORTHOTIC_SUBCATEGORIES.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => updateFilter('orthoticSubcategory', sub.id)}
                className={cn(
                  'border px-3 py-2 text-left text-xs transition-colors',
                  filters.orthoticSubcategory === sub.id
                    ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                    : 'border-[#38251E]/15 text-[#38251E] hover:border-[#38251E]'
                )}
              >
                {sub.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Width Filter */}
      <div className="border-t border-[#38251E]/10 pt-6">
        <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
          Width
        </h3>
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          {ALL_WIDTHS.map((width) => {
            const active = filters.widths.includes(width);
            return (
              <button
                key={width}
                type="button"
                onClick={() => toggleWidthFilter(width)}
                aria-pressed={active}
                className={cn(
                  'border px-2.5 py-2 text-center text-[11px] tracking-[0.08em] uppercase transition-colors',
                  active
                    ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                    : 'border-[#38251E]/20 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]'
                )}
              >
                {width}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="border-t border-[#38251E]/10 pt-6">
        <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
          Brand
        </h3>
        <ul className="mt-3.5 space-y-2">
          <li>
            <button
              type="button"
              onClick={() => updateFilter('brand', 'All')}
              className={cn(
                'flex w-full items-center justify-between py-0.5 text-left text-sm transition-colors',
                filters.brand === 'All'
                  ? 'font-medium text-[#38251E]'
                  : 'text-[#614B40] hover:text-[#38251E]'
              )}
            >
              <span>All Sample Brands</span>
              {filters.brand === 'All' && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#A8754E]" />
              )}
            </button>
          </li>
          {ALL_PRODUCT_BRANDS.map((brand) => {
            const active = filters.brand === brand;
            return (
              <li key={brand}>
                <button
                  type="button"
                  onClick={() => updateFilter('brand', brand)}
                  className={cn(
                    'flex w-full items-center justify-between py-0.5 text-left text-sm transition-colors',
                    active
                      ? 'font-medium text-[#38251E]'
                      : 'text-[#614B40] hover:text-[#38251E]'
                  )}
                >
                  <span>{brand}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A8754E]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Range Filter */}
      <div className="border-t border-[#38251E]/10 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
            Price Range
          </h3>
          <span className="text-xs tabular-nums text-[#38251E]">
            ${filters.minPrice} – ${filters.maxPrice}
          </span>
        </div>

        <div className="mt-4 space-y-3">
          <label className="block text-[11px] text-[#614B40]">
            Maximum sample price: ${filters.maxPrice}
            <input
              type="range"
              min={50}
              max={400}
              step={25}
              value={filters.maxPrice}
              onChange={(e) => {
                const nextMax = Number(e.target.value);
                if (filters.minPrice > nextMax) {
                  updateFilter('minPrice', 0);
                }
                updateFilter('maxPrice', nextMax);
              }}
              className="espresso-range mt-2"
            />
          </label>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[
              { label: 'Under $100', min: 0, max: 100 },
              { label: '$100–$225', min: 100, max: 225 },
              { label: '$225+', min: 225, max: 400 },
              { label: 'All', min: 0, max: 400 },
            ].map((preset) => {
              const active =
                filters.minPrice === preset.min &&
                filters.maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    updateFilter('minPrice', preset.min);
                    updateFilter('maxPrice', preset.max);
                  }}
                  className={cn(
                    'border px-2.5 py-1 text-[10px] tracking-[0.08em] uppercase transition-colors',
                    active
                      ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                      : 'border-[#38251E]/20 text-[#614B40] hover:border-[#38251E] hover:text-[#38251E]'
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clear Filters Button */}
      {activeFilterCount > 0 && (
        <div className="border-t border-[#38251E]/10 pt-5">
          <button
            type="button"
            onClick={resetFilters}
            className="btn-outline-espresso w-full py-2.5 text-[10px] font-medium tracking-[0.18em] uppercase"
          >
            Clear All Filters ({activeFilterCount})
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      {/* Editorial Collection Header */}
      <div className="border-b border-[#38251E]/10 bg-[#F1EAE0] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#614B40]"
          >
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="hover:text-[#38251E]"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-[#38251E]">Collection</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl sm:text-5xl font-light leading-tight text-[#38251E]">
                {headingMeta.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#614B40]">
                {headingMeta.subtitle}
              </p>
            </div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#A8754E]">
              Sample Demo Catalog · Editable Data
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-10 sm:px-8 lg:px-12 lg:pt-12">
        {/* Search, Sort & Product Count Toolbar */}
        <div className="flex flex-col gap-4 border-b border-[#38251E]/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A8754E]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              placeholder="Search styles, brands, or widths..."
              aria-label="Filter products by keyword"
              className="w-full border border-[#38251E]/20 bg-[#F8F4ED] py-2.5 pr-9 pl-10 text-xs text-[#38251E] placeholder:text-[#A99583] focus:border-[#38251E] focus:outline-none"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => updateFilter('search', '')}
                aria-label="Clear search query"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#614B40] hover:text-[#38251E]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
            <p className="text-xs tracking-[0.1em] uppercase tabular-nums text-[#614B40]">
              Showing{' '}
              <strong className="font-medium text-[#38251E]">
                {filteredProducts.length}
              </strong>{' '}
              {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-2 border border-[#38251E]/25 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#38251E] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>
                  Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </span>
              </button>

              <label className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#614B40]">
                <span className="hidden sm:inline">Sort:</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    updateFilter('sortBy', e.target.value as SortOption)
                  }
                  className="border border-[#38251E]/20 bg-[#F8F4ED] px-3 py-2.5 text-xs normal-case tracking-normal text-[#38251E] focus:border-[#38251E] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Alphabetical: A–Z</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {filters.category !== 'all' && (
              <button
                type="button"
                onClick={() => {
                  updateFilter('category', 'all');
                  updateFilter('orthoticSubcategory', 'all');
                }}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] text-[#38251E] hover:border-[#38251E]"
              >
                <span>{CATEGORY_TITLES[filters.category].title}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.brand !== 'All' && (
              <button
                type="button"
                onClick={() => updateFilter('brand', 'All')}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] text-[#38251E] hover:border-[#38251E]"
              >
                <span>Brand: {filters.brand}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.orthoticSubcategory !== 'all' && (
              <button
                type="button"
                onClick={() => updateFilter('orthoticSubcategory', 'all')}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] capitalize text-[#38251E] hover:border-[#38251E]"
              >
                <span>{filters.orthoticSubcategory.replace('-', ' ')}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.widths.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => toggleWidthFilter(w)}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] text-[#38251E] hover:border-[#38251E]"
              >
                <span>Width: {w}</span>
                <X className="h-3 w-3" />
              </button>
            ))}
            {(filters.minPrice > 0 || filters.maxPrice < 400) && (
              <button
                type="button"
                onClick={() => {
                  updateFilter('minPrice', 0);
                  updateFilter('maxPrice', 400);
                }}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] text-[#38251E] hover:border-[#38251E]"
              >
                <span>
                  ${filters.minPrice}–${filters.maxPrice}
                </span>
                <X className="h-3 w-3" />
              </button>
            )}
            {filters.search.trim() && (
              <button
                type="button"
                onClick={() => updateFilter('search', '')}
                className="inline-flex items-center gap-1.5 border border-[#38251E]/20 bg-[#F1EAE0] px-3 py-1 text-[11px] text-[#38251E] hover:border-[#38251E]"
              >
                <span>“{filters.search.trim()}”</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={resetFilters}
              className="ml-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#A8754E] underline underline-offset-4 hover:text-[#38251E]"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Main Content Grid: Sidebar + Products */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="hidden lg:block lg:col-span-3 lg:border-r lg:border-[#38251E]/10 lg:pr-8">
            <div className="sticky top-36">{filterPanelContent}</div>
          </aside>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="border border-[#38251E]/12 bg-[#F1EAE0]/70 px-6 py-20 text-center">
                <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                  No Matching Styles
                </p>
                <h2 className="mt-3 font-serif text-3xl text-[#38251E]">
                  No sample products match your active filters.
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#614B40]">
                  Try broadening your width selection, increasing the maximum
                  price range, or clearing all filters to view the entire
                  sample collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-espresso mt-7 px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    preferredWidth={
                      filters.widths.length === 1
                        ? filters.widths[0]
                        : undefined
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[75] flex lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#241713]/60 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 ml-auto flex h-full w-[86vw] max-w-sm flex-col bg-[#F8F4ED] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#38251E]/10 px-6 py-5">
              <h2 className="font-serif text-2xl text-[#38251E]">
                Filter Collection
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {filterPanelContent}
            </div>
            <div className="border-t border-[#38251E]/10 bg-[#F1EAE0] px-6 py-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="btn-espresso w-full py-3 text-[11px] font-medium tracking-[0.18em] uppercase"
              >
                Show {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
