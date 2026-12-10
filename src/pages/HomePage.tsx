import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Footprints,
  Layers,
  Ruler,
  Star,
} from 'lucide-react';
import {
  CATEGORIES,
  EDITORIAL_STORIES,
  FEATURED_BRANDS,
  ORTHOTIC_SUBCATEGORIES,
  SAMPLE_PRODUCTS,
  SAMPLE_TESTIMONIALS,
  STORE_CONFIG,
  WIDTH_OPTIONS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ShoeWidth } from '../types/store';
import { cn } from '../utils/cn';
import { EditorialImage } from '../components/EditorialImage';
import { ProductCard } from '../components/ProductCard';
import { FootFitIllustration } from '../components/FootFitIllustration';

gsap.registerPlugin(ScrollTrigger);

const TRUST_ITEMS = [
  {
    icon: Footprints,
    title: 'Comfort-First Selection',
    subtitle: 'Thoughtfully chosen for all-day ease',
  },
  {
    icon: Award,
    title: 'Premium Footwear Brands',
    subtitle: 'Birkenstock, Mephisto, New Balance & 20+',
  },
  {
    icon: Ruler,
    title: 'Multiple Width Options',
    subtitle: 'Narrow, medium, wide & extra-wide fits',
  },
  {
    icon: Layers,
    title: 'Orthotics & Arch Support',
    subtitle: 'Contoured insoles and daily cushioning',
  },
];

export const HomePage: React.FC = () => {
  const { navigateToCollection, navigateToPage } = useStore();
  const pageRef = useRef<HTMLDivElement>(null);
  const widthProductsRef = useRef<HTMLDivElement>(null);

  const [selectedWidth, setSelectedWidth] = useState<ShoeWidth>('Wide');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const featuredProducts = useMemo(
    () => SAMPLE_PRODUCTS.filter((p) => p.featured).slice(0, 8),
    []
  );

  const activeWidthMeta = useMemo(
    () =>
      WIDTH_OPTIONS.find((w) => w.id === selectedWidth) || WIDTH_OPTIONS[1],
    [selectedWidth]
  );

  const matchingWidthProducts = useMemo(() => {
    const matches = SAMPLE_PRODUCTS.filter((p) =>
      p.widths.includes(selectedWidth)
    );
    return matches.slice(0, 4);
  }, [selectedWidth]);

  const totalMatchingWidthCount = useMemo(
    () =>
      SAMPLE_PRODUCTS.filter((p) => p.widths.includes(selectedWidth)).length,
    [selectedWidth]
  );

  // Subtle transition when switching active width tab
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !widthProductsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.width-match-card',
        { opacity: 0.25, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, widthProductsRef);

    return () => ctx.revert();
  }, [selectedWidth]);

  // Master cinematic GSAP + ScrollTrigger system
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero image gentle scale settle
      gsap.fromTo(
        '.hero-bg-media',
        { scale: 1.08 },
        { scale: 1.0, duration: 1.8, ease: 'power3.out' }
      );

      // 2. Hero headline word reveal + supporting elements
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.hero-eyebrow',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7, clearProps: 'transform' }
        )
        .fromTo(
          '.hero-word',
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.09,
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.8, clearProps: 'transform' },
          '-=0.55'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: 'transform',
          },
          '-=0.5'
        )
        .fromTo(
          '.hero-bottom-note',
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.3'
        );

      // 3. Subtle Hero Parallax on scroll
      gsap.to('.hero-parallax-wrap', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 4. Generic section editorial heading reveals
      gsap.utils.toArray<HTMLElement>('.editorial-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // 5. Category cards smooth reveal
      gsap.fromTo(
        '.category-reveal-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.category-grid',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 6. Featured product cards staggered reveal
      gsap.fromTo(
        '.featured-product-item',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.featured-products-grid',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 7. Brand panel transitions
      gsap.fromTo(
        '.brand-panel',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.brand-panels-grid',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 8. Smooth image reveal masks (clip-path / scale)
      gsap.utils.toArray<HTMLElement>('.img-mask-reveal').forEach((wrap) => {
        const img = wrap.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, opacity: 0.85 },
            {
              scale: 1,
              opacity: 1,
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      });

      // 9. Subtle parallax on editorial feature photographs
      gsap.utils.toArray<HTMLElement>('.parallax-media').forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: media.parentElement || media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, pageRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  const handleScrollToFit = () => {
    const el = document.getElementById('perfect-fit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) =>
      prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <div ref={pageRef} className="w-full overflow-x-clip">
      {/* =================================================================
          1. CINEMATIC HERO — THE ART OF EVERYDAY COMFORT
      ================================================================= */}
      <section className="hero-section relative flex min-h-[700px] h-[100svh] max-h-[960px] w-full items-center overflow-hidden bg-[#241713] text-[#F8F4ED]">
        {/* Background Media with Parallax */}
        <div className="hero-parallax-wrap absolute inset-0 -top-8 -bottom-12 will-change-transform">
          <EditorialImage
            src="./images/hero-editorial.jpg"
            fallback="./images/hero-editorial.jpg"
            alt="Woman walking effortlessly in espresso leather comfort footwear across a sunlit travertine architectural interior"
            loading="eager"
            className="hero-bg-media object-[68%_center] sm:object-[64%_center] lg:object-center"
          />
        </div>

        {/* Rich Warm Espresso Editorial Scrim for Crisp Left-Side Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#241713]/88 via-[#241713]/52 to-transparent sm:from-[#241713]/80 sm:via-[#241713]/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#241713]/65 to-transparent"
        />

        {/* Editorial Left-Aligned Composition */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-32 pb-8 sm:px-8 lg:px-12 lg:pt-36 lg:pb-11">
          <div className="my-auto max-w-2xl">
            <p className="hero-eyebrow text-[11px] font-medium tracking-[0.28em] uppercase text-[#C9AD91]">
              The Art of Everyday Comfort
            </p>

            <h1 className="mt-4 font-serif text-[44px] sm:text-6xl lg:text-[66px] xl:text-[80px] font-light leading-[1.03] tracking-[-0.01em] text-[#F8F4ED]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-word inline-block">Every</span>{' '}
                <span className="hero-word inline-block">Step</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-word inline-block italic font-normal text-[#E5D4C0]">
                  Deserves
                </span>{' '}
                <span className="hero-word inline-block">Better.</span>
              </span>
            </h1>

            <p className="hero-sub mt-6 max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#F8F4ED]/88">
              Discover thoughtfully selected comfort footwear, supportive
              orthotics, and exceptional brands designed to keep you moving
              comfortably.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => navigateToCollection({ category: 'all' })}
                className="hero-cta group inline-flex items-center justify-center gap-3 bg-[#F8F4ED] px-8 py-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[#241713] transition-colors duration-300 hover:bg-[#E5D4C0]"
              >
                <span>Explore Footwear</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </button>

              <button
                type="button"
                onClick={handleScrollToFit}
                className="hero-cta inline-flex items-center justify-center gap-3 border border-[#F8F4ED]/55 bg-[#241713]/25 px-8 py-4 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F8F4ED] backdrop-blur-xs transition-all duration-300 hover:border-[#F8F4ED] hover:bg-[#F8F4ED]/15"
              >
                <span>Find Your Comfort</span>
              </button>
            </div>
          </div>

          {/* Bottom Editorial Label */}
          <div className="hero-bottom-note flex flex-col justify-between gap-4 border-t border-[#F8F4ED]/20 pt-5 sm:flex-row sm:items-center">
            <p className="font-serif text-base sm:text-lg italic tracking-[0.02em] text-[#E5D4C0]">
              “Comfort is not a luxury. It&apos;s a better way to move.”
            </p>
            <div className="hidden sm:flex items-center gap-3 text-[10px] tracking-[0.22em] uppercase text-[#E5D4C0]/80">
              <span>Narrow to Extra-Wide</span>
              <span className="h-[1px] w-8 bg-[#C9AD91]/70" />
              <span>20+ Curated Brands</span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. TRUST & EXPERTISE STRIP
      ================================================================= */}
      <section
        aria-label="Store strengths"
        className="border-b border-[#38251E]/10 bg-[#F1EAE0]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#38251E]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-start gap-4 px-6 py-7 sm:px-8 lg:py-9 transition-colors duration-300 hover:bg-[#E5D4C0]/35"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#38251E]/15 bg-[#F8F4ED] text-[#A8754E] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:border-[#A8754E]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.35} />
                </div>
                <div>
                  <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-[#38251E]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#614B40]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          3. SHOP BY CATEGORY
      ================================================================= */}
      <section className="bg-[#F8F4ED] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="editorial-reveal flex flex-col justify-between gap-6 border-b border-[#38251E]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Curated Collections
              </p>
              <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-tight text-[#38251E]">
                Find Your Perfect Fit.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'all' })}
              className="editorial-link-static self-start text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E] hover:text-[#A8754E] md:self-auto"
            >
              <span>View All Collections</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="category-grid mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => navigateToCollection({ category: category.slug })}
                className="category-reveal-card group flex flex-col text-left focus:outline-none"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0]">
                  <EditorialImage
                    src={category.image}
                    fallback={category.fallback}
                    alt={category.title}
                    className="transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#241713]/72 via-[#241713]/15 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
                  />
                  <span className="absolute top-4 left-4 text-[10px] font-medium tracking-[0.22em] text-[#F8F4ED]/80 tabular-nums">
                    0{index + 1}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#F8F4ED]">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-normal leading-snug">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E5D4C0]/90">
                      {category.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] uppercase text-[#F8F4ED]">
                      <span>{category.cta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          4. FEATURED PRODUCTS (8 Realistic Sample Products)
      ================================================================= */}
      <section className="border-t border-[#38251E]/10 bg-[#F8F4ED] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="editorial-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Seasonal Edit · Sample Catalog
              </p>
              <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-tight text-[#38251E]">
                Comfort Worth Discovering.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#614B40]">
              Sample product representations shown for front-end demonstration.
              Prices, colors, widths, and availability are structured for easy
              editing.
            </p>
          </div>

          <div className="featured-products-grid mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                className="featured-product-item"
              />
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'all' })}
              className="btn-outline-espresso inline-flex items-center gap-3 px-10 py-4 text-[11px] font-medium tracking-[0.2em] uppercase"
            >
              <span>Explore Full Sample Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. PREMIUM BRAND SHOWCASE (Deep Espresso Contrast Section)
      ================================================================= */}
      <section className="bg-[#241713] py-20 sm:py-28 lg:py-32 text-[#F8F4ED]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="editorial-reveal flex flex-col justify-between gap-6 border-b border-[#F8F4ED]/12 pb-9 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#C9AD91]">
                Curated Footwear Labels
              </p>
              <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-tight text-[#F8F4ED]">
                Exceptional Brands.{' '}
                <span className="italic text-[#E5D4C0]">Everyday Comfort.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateToPage('brands')}
              className="editorial-link-static self-start text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9AD91] hover:text-[#F8F4ED] md:self-auto"
            >
              <span>Browse Brand Directory</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="brand-panels-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => navigateToCollection({ brand: brand.name })}
                className="brand-panel group flex flex-col border border-[#F8F4ED]/12 bg-[#38251E]/40 text-left transition-colors duration-400 hover:border-[#C9AD91]/60 hover:bg-[#38251E]/70"
              >
                <div className="aspect-[5/4] w-full overflow-hidden bg-[#F1EAE0]">
                  <EditorialImage
                    src={brand.image}
                    fallback={brand.fallback}
                    alt={`${brand.name} footwear collection`}
                    className="transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9AD91]">
                      {brand.originNote}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl tracking-[0.1em] uppercase text-[#F8F4ED]">
                      {brand.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#E5D4C0]/80">
                      {brand.tagline}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.18em] uppercase text-[#C9AD91] group-hover:text-[#F8F4ED]">
                    <span>Shop {brand.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}

            {/* 4th Panel: 20+ MORE BRANDS */}
            <button
              type="button"
              onClick={() => navigateToPage('brands')}
              className="brand-panel group relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#C9AD91]/45 bg-[#38251E] p-7 text-left transition-all duration-400 hover:border-[#C9AD91]"
            >
              <div className="absolute inset-0 opacity-28 transition-opacity duration-500 group-hover:opacity-38">
                <EditorialImage
                  src="./images/boutique-interior.jpg"
                  fallback="./images/boutique-interior.jpg"
                  alt="Luxury comfort footwear boutique shelving"
                  className="transition-transform duration-800 group-hover:scale-106"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#241713] via-[#241713]/70 to-[#38251E]/50"
              />

              <p className="relative z-10 text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
                Extended Selection
              </p>

              <div className="relative z-10">
                <p className="font-serif text-5xl font-light text-[#E5D4C0]">
                  20+
                </p>
                <h3 className="mt-1 font-serif text-2xl tracking-[0.1em] uppercase text-[#F8F4ED]">
                  More Brands
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#E5D4C0]/85">
                  Explore an extensive selection of comfort footwear, European
                  walking labels, and specialty arch support makers.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-b border-[#C9AD91] pb-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#F8F4ED]">
                  <span>Explore All Brands</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </div>

          <p className="mt-8 text-[11px] text-[#E5D4C0]/50">
            Brand names are presented as illustrative retail catalog examples for
            this front-end redesign concept and do not imply official
            endorsement or exclusive partnership.
          </p>
        </div>
      </section>

      {/* =================================================================
          6. THE PERFECT FIT EXPERIENCE (Interactive Width Selector)
      ================================================================= */}
      <section
        id="perfect-fit"
        className="scroll-mt-24 border-b border-[#38251E]/10 bg-[#F1EAE0] py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Heading + Interactive 4 Width Cards */}
            <div className="editorial-reveal lg:col-span-7">
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                The Perfect Fit Experience
              </p>
              <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-tight text-[#38251E]">
                Because Every Foot Is Different.
              </h2>
              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#614B40]">
                Finding comfortable shoes starts with finding the right fit.
                Explore options designed for different foot shapes and width
                preferences.
              </p>

              {/* 4 Interactive Width Selection Cards */}
              <div
                role="tablist"
                aria-label="Select shoe width preference"
                className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                {WIDTH_OPTIONS.map((opt) => {
                  const active = opt.id === selectedWidth;
                  const count = SAMPLE_PRODUCTS.filter((p) =>
                    p.widths.includes(opt.id)
                  ).length;
                  return (
                    <button
                      key={opt.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedWidth(opt.id)}
                      className={cn(
                        'group flex flex-col justify-between border p-5 text-left transition-all duration-300',
                        active
                          ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED] shadow-[0_12px_32px_rgba(36,23,19,0.14)]'
                          : 'border-[#38251E]/15 bg-[#F8F4ED] text-[#38251E] hover:border-[#38251E]/50'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'text-[10px] font-medium tracking-[0.2em] uppercase tabular-nums',
                            active ? 'text-[#C9AD91]' : 'text-[#A8754E]'
                          )}
                        >
                          {opt.code}
                        </span>
                        <span
                          className={cn(
                            'text-[10px] tracking-[0.14em] uppercase tabular-nums',
                            active ? 'text-[#E5D4C0]/80' : 'text-[#614B40]'
                          )}
                        >
                          {count} Sample Styles
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-2xl font-normal">
                        {opt.title}
                      </h3>
                      <p
                        className={cn(
                          'mt-1 text-xs leading-relaxed',
                          active ? 'text-[#E5D4C0]/85' : 'text-[#614B40]'
                        )}
                      >
                        {opt.shortNote}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Width Description & Primary CTA */}
              <div className="mt-7 flex flex-col justify-between gap-5 border-t border-[#38251E]/12 pt-6 sm:flex-row sm:items-center">
                <p className="max-w-md text-xs leading-relaxed text-[#38251E]/85">
                  {activeWidthMeta.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigateToCollection({ widths: [selectedWidth] })
                  }
                  className="btn-espresso inline-flex shrink-0 items-center justify-center gap-2.5 px-7 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
                >
                  <span>Explore Your Fit</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Right: Dynamic Architectural Foot Fit Illustration */}
            <div className="editorial-reveal lg:col-span-5 lg:pl-4">
              <FootFitIllustration activeWidth={selectedWidth} />
            </div>
          </div>

          {/* Dynamically Updated Sample Products for Selected Width */}
          <div
            ref={widthProductsRef}
            className="mt-14 border-t border-[#38251E]/12 pt-10"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#A8754E]">
                  Filtered Sample Selection
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#38251E]">
                  Available in {selectedWidth} Width
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigateToCollection({ widths: [selectedWidth] })
                }
                className="editorial-link self-start text-[11px] font-medium tracking-[0.16em] uppercase text-[#38251E] hover:text-[#A8754E] sm:self-auto"
              >
                <span>
                  View All {totalMatchingWidthCount} {selectedWidth} Options
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="no-scrollbar mt-8 -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {matchingWidthProducts.map((product) => (
                <ProductCard
                  key={`${selectedWidth}-${product.id}`}
                  product={product}
                  preferredWidth={selectedWidth}
                  className="width-match-card w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. ORTHOTICS & ARCH SUPPORT FEATURE (Split-Screen Editorial)
      ================================================================= */}
      <section className="bg-[#F8F4ED] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Large Close-up Photography */}
            <div className="img-mask-reveal relative aspect-[4/3] w-full overflow-hidden border border-[#38251E]/10 bg-[#38251E] lg:col-span-6 lg:aspect-auto lg:min-h-[600px]">
              <div className="parallax-media absolute -inset-y-8 inset-x-0 will-change-transform">
                <EditorialImage
                  src="./images/orthotics-hero.jpg"
                  fallback="./images/orthotics-hero.jpg"
                  alt="Macro photograph of contoured natural cork footbeds and premium leather arch support insoles on dark walnut surface"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#241713]/55 via-transparent to-transparent"
              />
              <p className="absolute bottom-6 left-6 right-6 font-serif text-lg italic text-[#F8F4ED]/90">
                Natural cork, supple leather, and sculpted cushioning engineered
                for calm everyday support.
              </p>
            </div>

            {/* Refined Typography & 3 Subcategories */}
            <div className="editorial-reveal flex flex-col justify-between lg:col-span-6 lg:pl-6">
              <div>
                <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                  Orthotics &amp; Arch Support
                </p>
                <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[52px] font-light leading-tight text-[#38251E]">
                  Support That Moves With You.
                </h2>
                <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#614B40]">
                  Explore comfort-focused support options designed to complement
                  your footwear and everyday movement.
                </p>
              </div>

              <div className="mt-10 divide-y divide-[#38251E]/12 border-y border-[#38251E]/12">
                {ORTHOTIC_SUBCATEGORIES.map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() =>
                      navigateToCollection({
                        category: 'orthotics',
                        orthoticSubcategory: sub.id,
                      })
                    }
                    className="group flex w-full items-center gap-5 py-5 text-left transition-colors hover:bg-[#F1EAE0]/60 sm:px-3"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0]">
                      <EditorialImage
                        src={sub.image}
                        fallback={sub.fallback}
                        alt={sub.title}
                        className="transition-transform duration-500 group-hover:scale-108"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-2xl text-[#38251E] transition-colors group-hover:text-[#A8754E]">
                        {sub.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#614B40]">
                        {sub.description}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-[#38251E]">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => navigateToPage('orthotics')}
                  className="btn-espresso inline-flex items-center gap-3 px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
                >
                  <span>Explore Orthotics Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. EDITORIAL LIFESTYLE SECTION (Staggered Storytelling)
      ================================================================= */}
      <section className="border-t border-[#38251E]/10 bg-[#F8F4ED] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="editorial-reveal max-w-2xl">
            <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
              Editorial Stories
            </p>
            <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-tight text-[#38251E]">
              Comfort Is a Journey.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
            {EDITORIAL_STORIES.map((story, idx) => (
              <article
                key={story.id}
                className={cn(
                  'editorial-reveal group flex flex-col',
                  idx === 1 && 'lg:mt-14',
                  idx === 2 && 'lg:mt-6'
                )}
              >
                <div className="img-mask-reveal relative aspect-[4/5] w-full overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0]">
                  <EditorialImage
                    src={story.image}
                    fallback={story.fallback}
                    alt={story.title}
                    className="transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className="mt-6">
                  <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                    <span className="tabular-nums">{story.number}</span>
                    <span className="h-[1px] w-6 bg-[#C9AD91]" />
                    <span>{story.eyebrow}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-3xl font-normal text-[#38251E]">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#614B40]">
                    {story.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (story.targetPage) {
                        navigateToPage(story.targetPage);
                      } else {
                        navigateToCollection({ category: story.targetCategory });
                      }
                    }}
                    className="editorial-link mt-5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#38251E] hover:text-[#A8754E]"
                  >
                    <span>{story.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          9. CUSTOMER TRUST & SAMPLE TESTIMONIALS (Smooth Carousel)
      ================================================================= */}
      <section className="border-y border-[#38251E]/10 bg-[#E5D4C0]/40 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-8 lg:px-12">
          <div className="editorial-reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Customer Perspectives · Sample Copy
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#38251E]">
                Comfort Speaks for Itself.
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="mr-2 text-xs tabular-nums tracking-[0.16em] text-[#614B40]">
                0{testimonialIdx + 1} / 0{SAMPLE_TESTIMONIALS.length}
              </span>
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous sample testimonial"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#38251E]/25 bg-[#F8F4ED] text-[#38251E] transition-colors hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#F8F4ED]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next sample testimonial"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#38251E]/25 bg-[#F8F4ED] text-[#38251E] transition-colors hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#F8F4ED]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Smooth Horizontal Carousel Track */}
          <div className="mt-10 overflow-hidden border border-[#38251E]/12 bg-[#F8F4ED]">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${testimonialIdx * 100}%)` }}
            >
              {SAMPLE_TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="w-full shrink-0 px-7 py-10 sm:px-14 sm:py-14"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex items-center gap-1 text-[#A8754E]"
                      aria-label={`${item.rating} out of 5 stars (sample illustration)`}
                    >
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5"
                          fill="currentColor"
                          strokeWidth={1.2}
                        />
                      ))}
                    </div>
                    <span className="border border-[#38251E]/15 bg-[#F1EAE0] px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase text-[#614B40]">
                      {item.label}
                    </span>
                  </div>

                  <blockquote className="mt-7 font-serif text-2xl sm:text-3xl lg:text-[34px] font-light leading-[1.35] text-[#38251E]">
                    “{item.quote}”
                  </blockquote>

                  <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[#38251E]/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#38251E]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#614B40]">
                        {item.location}
                      </p>
                    </div>
                    <p className="text-xs italic text-[#A8754E]">
                      Referenced item: {item.productRef}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              {SAMPLE_TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTestimonialIdx(idx)}
                  aria-label={`Go to sample testimonial ${idx + 1}`}
                  className={cn(
                    'h-[2px] transition-all duration-300',
                    idx === testimonialIdx
                      ? 'w-10 bg-[#38251E]'
                      : 'w-5 bg-[#38251E]/25 hover:bg-[#38251E]/55'
                  )}
                />
              ))}
            </div>
            <p className="text-[11px] text-[#614B40]">
              Illustrative placeholder testimonials shown for design preview —
              replace with verified customer reviews prior to launch.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. ABOUT THE BUSINESS
      ================================================================= */}
      <section className="bg-[#F8F4ED] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="editorial-reveal order-2 lg:order-1 lg:col-span-5">
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                About {STORE_CONFIG.brandName}
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light leading-[1.12] text-[#38251E]">
                More Than Shoes. A Better Way to Feel Every Step.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#614B40]">
                We believe finding the right footwear should feel simple. Our
                carefully selected collection brings together comfort-focused
                shoes, trusted brands, orthotics, and supportive solutions for
                different needs and preferences.
              </p>
              <div className="mt-7 border-l-2 border-[#C9AD91] pl-4 text-xs leading-relaxed text-[#614B40]">
                <p>{STORE_CONFIG.placeholders.foundedNote}</p>
                <p className="mt-1">
                  Company history, store credentials, and team details are kept
                  as editable placeholders.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToPage('about')}
                className="btn-espresso mt-9 inline-flex items-center gap-3 px-8 py-4 text-[11px] font-medium tracking-[0.2em] uppercase"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="img-mask-reveal order-1 relative aspect-[5/4] w-full overflow-hidden border border-[#38251E]/10 bg-[#F1EAE0] lg:order-2 lg:col-span-7">
              <div className="parallax-media absolute -inset-y-8 inset-x-0 will-change-transform">
                <EditorialImage
                  src="./images/boutique-interior.jpg"
                  fallback="./images/boutique-interior.jpg"
                  alt="Warm luxury comfort footwear boutique with espresso wood shelving, travertine display table, and natural daylight"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
