import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ADDITIONAL_BRANDS,
  ALL_PRODUCT_BRANDS,
  FEATURED_BRANDS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';
import { EditorialImage } from '../components/EditorialImage';

const FOCUS_TABS = [
  'All',
  'Comfort Footwear',
  'European Craft',
  'Walking & Athletic',
  'Orthotics & Insoles',
] as const;

export const BrandsPage: React.FC = () => {
  const { navigateToCollection, showToast } = useStore();
  const [activeFocus, setActiveFocus] = useState<(typeof FOCUS_TABS)[number]>(
    'All'
  );

  const visibleAdditional = useMemo(() => {
    if (activeFocus === 'All') return ADDITIONAL_BRANDS;
    return ADDITIONAL_BRANDS.filter((b) => b.focus === activeFocus);
  }, [activeFocus]);

  const handleSelectBrand = (brandName: string) => {
    if (ALL_PRODUCT_BRANDS.includes(brandName)) {
      navigateToCollection({ brand: brandName });
    } else {
      showToast({
        title: `${brandName} — Directory Placeholder`,
        subtitle:
          'Add sample or live inventory items for this label in src/data/catalog.ts to populate its collection page.',
        actionLabel: 'Browse Sample Catalog',
        onAction: () => navigateToCollection({ category: 'all' }),
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      {/* Header */}
      <div className="border-b border-[#38251E]/10 bg-[#241713] py-16 sm:py-20 text-[#F8F4ED]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#C9AD91]">
            Brand Directory
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-tight">
            Exceptional Brands.{' '}
            <span className="italic text-[#E5D4C0]">Everyday Comfort.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#E5D4C0]/80">
            Explore our core comfort footwear labels alongside a curated
            directory of 20+ specialty footwear and arch support makers carrying
            widths from narrow to extra-wide.
          </p>
        </div>
      </div>

      {/* Featured 3 Editorial Panels */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
          Signature Collections
        </p>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {FEATURED_BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="group flex flex-col border border-[#38251E]/12 bg-[#F1EAE0]"
            >
              <button
                type="button"
                onClick={() => navigateToCollection({ brand: brand.name })}
                className="aspect-[5/4] w-full overflow-hidden bg-[#E5D4C0]/40"
              >
                <EditorialImage
                  src={brand.image}
                  fallback={brand.fallback}
                  alt={brand.name}
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </button>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#A8754E]">
                    {brand.originNote}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl tracking-[0.06em] uppercase text-[#38251E]">
                    {brand.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#614B40]">
                    {brand.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateToCollection({ brand: brand.name })}
                  className="editorial-link-static mt-7 self-start text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E] hover:text-[#A8754E]"
                >
                  <span>Shop {brand.name} Samples</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 20+ Additional Brands Directory */}
      <section className="border-t border-[#38251E]/10 bg-[#F1EAE0] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Extended Assortment
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#38251E]">
                20+ Additional Comfort Footwear &amp; Support Brands
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FOCUS_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFocus(tab)}
                  className={cn(
                    'border px-3.5 py-2 text-[10px] font-medium tracking-[0.14em] uppercase transition-colors',
                    activeFocus === tab
                      ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                      : 'border-[#38251E]/20 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleAdditional.map((brand) => {
              const hasSampleItems = ALL_PRODUCT_BRANDS.includes(brand.name);
              return (
                <button
                  key={brand.name}
                  type="button"
                  onClick={() => handleSelectBrand(brand.name)}
                  className="group flex flex-col justify-between border border-[#38251E]/12 bg-[#F8F4ED] p-5 text-left transition-all hover:border-[#38251E] hover:shadow-[0_10px_28px_rgba(36,23,19,0.08)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] tracking-[0.16em] uppercase text-[#A8754E]">
                        {brand.focus}
                      </span>
                      {hasSampleItems && (
                        <span className="text-[9px] font-medium tracking-[0.14em] uppercase text-[#38251E]">
                          In Demo
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-[#38251E] group-hover:text-[#A8754E]">
                      {brand.name}
                    </h3>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#38251E]/10 pt-3 text-[11px] text-[#614B40]">
                    <span>{brand.widthsSummary}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-8 text-xs text-[#614B40]">
            Note: Brand names above are illustrative sample representations for
            front-end layout demonstration. No official partnership,
            authorization, or endorsement is claimed.
          </p>
        </div>
      </section>
    </div>
  );
};
