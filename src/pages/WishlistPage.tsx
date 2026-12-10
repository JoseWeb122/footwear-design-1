import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, navigateToCollection } = useStore();

  const savedProducts = useMemo(
    () => SAMPLE_PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      <div className="border-b border-[#38251E]/10 bg-[#F1EAE0] py-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
            Saved Selection
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#38251E]">
              Your Wishlist
            </h1>
            <p className="text-xs tracking-[0.14em] uppercase tabular-nums text-[#614B40]">
              {savedProducts.length}{' '}
              {savedProducts.length === 1 ? 'Saved Item' : 'Saved Items'}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-12 sm:px-8 lg:px-12">
        {savedProducts.length === 0 ? (
          <div className="border border-[#38251E]/12 bg-[#F1EAE0]/65 px-6 py-24 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#38251E]/15 bg-[#F8F4ED] text-[#A8754E]">
              <Heart className="h-6 w-6" strokeWidth={1.3} />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-[#38251E]">
              No favorites saved yet.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#614B40]">
              Select the heart icon on any comfort shoe, sandal, or orthotic
              insole to curate your personal shortlist.
            </p>
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'all' })}
              className="btn-espresso mt-7 px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            >
              Browse Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
