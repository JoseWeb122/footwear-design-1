import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ORTHOTIC_SUBCATEGORIES, SAMPLE_PRODUCTS } from '../data/catalog';
import { OrthoticSubcategory } from '../types/store';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';

export const OrthoticsPage: React.FC = () => {
  const { navigateToCollection } = useStore();
  const [selectedSub, setSelectedSub] = useState<OrthoticSubcategory | 'all'>(
    'all'
  );

  const orthoticProducts = useMemo(() => {
    const all = SAMPLE_PRODUCTS.filter((p) =>
      p.collections.includes('orthotics')
    );
    if (selectedSub === 'all') return all;
    return all.filter((p) => p.orthoticSubcategory === selectedSub);
  }, [selectedSub]);

  const pairedFootwear = useMemo(
    () =>
      SAMPLE_PRODUCTS.filter(
        (p) => p.isFootwear && p.widths.includes('Wide')
      ).slice(0, 4),
    []
  );

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      {/* Split-Screen Editorial Hero */}
      <section className="border-b border-[#38251E]/10 bg-[#F1EAE0]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-8 lg:col-span-6 lg:px-12 lg:py-20">
            <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
              Orthotics &amp; Arch Support
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-tight text-[#38251E]">
              Support That Moves With You.
            </h1>
            <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#614B40]">
              Explore comfort-focused support options designed to complement
              your footwear and everyday movement — from sculpted leather arch
              supports to full-length cork insoles and layered cushioning.
            </p>
            <p className="mt-5 text-[11px] text-[#614B40]/80">
              Disclaimer: Descriptions are for general comfort and browsing
              reference only and do not constitute medical or podiatric advice.
            </p>
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#38251E] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
            <EditorialImage
              src="./images/orthotics-hero.jpg"
              fallback="./images/orthotics-hero.jpg"
              alt="Contoured cork footbeds and leather orthotic arch support insoles"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Subcategory Cards + Filterable Sample Products */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ORTHOTIC_SUBCATEGORIES.map((sub) => {
            const active = selectedSub === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() =>
                  setSelectedSub(active ? 'all' : sub.id)
                }
                className={cn(
                  'group flex flex-col border text-left transition-all',
                  active
                    ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
                    : 'border-[#38251E]/12 bg-[#F1EAE0] text-[#38251E] hover:border-[#38251E]'
                )}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5D4C0]/40">
                  <EditorialImage
                    src={sub.image}
                    fallback={sub.fallback}
                    alt={sub.title}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p
                    className={cn(
                      'text-[10px] tracking-[0.2em] uppercase',
                      active ? 'text-[#C9AD91]' : 'text-[#A8754E]'
                    )}
                  >
                    {sub.productHint}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl">{sub.title}</h2>
                  <p
                    className={cn(
                      'mt-2 text-xs leading-relaxed',
                      active ? 'text-[#E5D4C0]/85' : 'text-[#614B40]'
                    )}
                  >
                    {sub.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 border-b border-[#38251E]/10 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#A8754E]">
                Sample Support Collection
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[#38251E]">
                {selectedSub === 'all'
                  ? 'All Orthotics & Arch Supports'
                  : ORTHOTIC_SUBCATEGORIES.find((s) => s.id === selectedSub)
                      ?.title}
              </h2>
            </div>
            {selectedSub !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedSub('all')}
                className="text-xs tracking-[0.14em] uppercase text-[#A8754E] underline underline-offset-4 hover:text-[#38251E]"
              >
                Show All Types
              </button>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {orthoticProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Paired Orthotic-Friendly Footwear */}
      <section className="border-t border-[#38251E]/10 bg-[#F1EAE0] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                Removable Footbeds &amp; Extra Depth
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#38251E]">
                Footwear Made to Pair With Support
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'wide-extra-wide' })}
              className="editorial-link-static self-start text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E] sm:self-auto"
            >
              <span>Shop Wide &amp; Extra-Wide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {pairedFootwear.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
