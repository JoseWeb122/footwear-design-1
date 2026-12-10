import React, { useState } from 'react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product, ShoeWidth } from '../types/store';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
  className?: string;
  preferredWidth?: ShoeWidth;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className,
  preferredWidth,
}) => {
  const {
    navigateToProduct,
    openQuickView,
    addToCart,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const selectedColor = product.colors[selectedColorIndex] || product.colors[0];
  const primaryImageIndex = selectedColor?.imageIndex ?? 0;
  const primaryImg = product.images[primaryImageIndex] || product.images[0];
  const secondaryImg =
    product.images[(primaryImageIndex + 1) % product.images.length] ||
    product.images[0];
  const hasSwapImage = product.images.length > 1;
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultWidth =
      preferredWidth && product.widths.includes(preferredWidth)
        ? preferredWidth
        : product.widths.includes('Medium')
        ? 'Medium'
        : product.widths[0];
    const defaultSize =
      product.sizes[Math.floor(product.sizes.length / 2)] || product.sizes[0];

    addToCart({
      product,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      width: defaultWidth,
      size: defaultSize,
      quantity: 1,
      openDrawer: false,
    });
  };

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'product-card group flex flex-col bg-transparent',
        className
      )}
    >
      {/* Editorial Image Frame */}
      <div className="relative aspect-[5/4] w-full overflow-hidden border border-[#38251E]/8 bg-[#F1EAE0]">
        <button
          type="button"
          onClick={() => navigateToProduct(product.slug)}
          aria-label={`View ${product.brand} ${product.name}`}
          className="relative block h-full w-full cursor-pointer overflow-hidden focus:outline-none"
        >
          <EditorialImage
            src={primaryImg.src}
            fallback={primaryImg.fallback}
            alt={primaryImg.alt}
            className={cn(
              'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isHovered && hasSwapImage
                ? 'scale-[1.04] opacity-0'
                : isHovered
                ? 'scale-[1.05] opacity-100'
                : 'scale-100 opacity-100'
            )}
          />
          {hasSwapImage && (
            <EditorialImage
              src={secondaryImg.src}
              fallback={secondaryImg.fallback}
              alt={secondaryImg.alt}
              className={cn(
                'absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isHovered
                  ? 'scale-[1.04] opacity-100'
                  : 'scale-100 opacity-0'
              )}
            />
          )}
        </button>

        {/* Subtle Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={cn(
            'absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center border transition-all duration-300',
            wishlisted
              ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED]'
              : 'border-[#38251E]/10 bg-[#F8F4ED]/88 text-[#38251E] backdrop-blur-xs hover:border-[#38251E] hover:bg-[#F8F4ED]'
          )}
        >
          <Heart
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            fill={wishlisted ? 'currentColor' : 'none'}
          />
        </button>

        {/* Desktop Hover Reveal Action Bar */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 z-10 hidden md:grid grid-cols-2 border-t border-[#38251E]/10 bg-[#F8F4ED]/95 backdrop-blur-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isHovered
              ? 'translate-y-0 opacity-100'
              : 'translate-y-full opacity-0'
          )}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="flex items-center justify-center gap-1.5 border-r border-[#38251E]/10 py-3 text-[10px] font-medium tracking-[0.16em] uppercase text-[#38251E] transition-colors hover:bg-[#E5D4C0]/55"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex items-center justify-center gap-1.5 bg-[#38251E] py-3 text-[10px] font-medium tracking-[0.16em] uppercase text-[#F8F4ED] transition-colors hover:bg-[#241713]"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Editorial Product Meta */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] uppercase">
          <span className="font-medium text-[#A8754E]">{product.brand}</span>
          <span className="text-[#614B40]/85">{product.widthLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => navigateToProduct(product.slug)}
          className="mt-1.5 text-left font-serif text-[21px] leading-snug font-normal text-[#38251E] transition-colors hover:text-[#A8754E]"
        >
          {product.name}
        </button>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="text-sm font-normal tabular-nums text-[#38251E]">
            ${product.price.toFixed(0)}
            <span className="ml-1.5 text-[10px] tracking-[0.1em] uppercase text-[#A99583]">
              Sample
            </span>
          </p>

          {/* Color Swatch Indicators */}
          <div
            className="flex items-center gap-1.5"
            aria-label="Available color options"
          >
            {product.colors.map((color, idx) => {
              const active = idx === selectedColorIndex;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Select color ${color.name}`}
                  onClick={() => setSelectedColorIndex(idx)}
                  className={cn(
                    'flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-200',
                    active
                      ? 'border-[#38251E] p-[2px]'
                      : 'border-[#38251E]/25 p-0 hover:border-[#38251E]/60'
                  )}
                >
                  <span
                    className="h-full w-full rounded-full border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Touch Action Row */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 md:hidden">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="border border-[#38251E]/20 py-2 text-[10px] font-medium tracking-[0.14em] uppercase text-[#38251E] transition-colors hover:bg-[#E5D4C0]/40"
          >
            Quick View
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#38251E] py-2 text-[10px] font-medium tracking-[0.14em] uppercase text-[#F8F4ED] transition-colors hover:bg-[#241713]"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
};
