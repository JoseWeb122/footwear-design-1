import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  ALL_WIDTHS,
  CATEGORIES,
  FEATURED_BRANDS,
  STORE_CONFIG,
} from '../data/catalog';
import { MegaMenuKey, useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';
import { EditorialImage } from './EditorialImage';
import { AnnouncementBar } from './AnnouncementBar';

export const Header: React.FC = () => {
  const {
    page,
    navigateToPage,
    navigateToCollection,
    navigateToInfo,
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsSearchOpen,
    activeMegaMenu,
    setActiveMegaMenu,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    showToast,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Staggered navigation entrance via GSAP
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !navRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.nav-stagger',
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Animate mega-menu panel on open
  useEffect(() => {
    if (!activeMegaMenu || !megaMenuRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        megaMenuRef.current,
        { opacity: 0, y: -8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    });
    return () => ctx.revert();
  }, [activeMegaMenu]);

  // Close menus on Escape and clean up hover timer on unmount
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [setActiveMegaMenu, setIsMobileMenuOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleOpenMenu = (menu: MegaMenuKey) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMegaMenu(menu);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  };

  const isTransparent =
    page === 'home' && !isScrolled && !activeMegaMenu && !isMobileMenuOpen;

  return (
    <div
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500'
      )}
      onMouseLeave={handleScheduleClose}
    >
      <AnnouncementBar />

      <header
        ref={navRef}
        className={cn(
          'relative w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isTransparent
            ? 'border-b border-[#F8F4ED]/15 bg-gradient-to-b from-[#241713]/65 via-[#241713]/25 to-transparent text-[#F8F4ED]'
            : 'border-b border-[#38251E]/10 bg-[#F8F4ED]/95 text-[#38251E] shadow-[0_6px_28px_rgba(36,23,19,0.06)] backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-6 xl:px-12">
          {/* Left: Custom text-based brand logo placeholder & tagline */}
          <div className="nav-stagger flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="group flex flex-col items-start text-left focus:outline-none"
            >
              <span className="font-serif text-lg sm:text-[21px] lg:text-lg xl:text-[22px] font-medium tracking-[0.18em] xl:tracking-[0.2em] uppercase leading-none whitespace-nowrap">
                {STORE_CONFIG.brandName}
              </span>
              <span
                className={cn(
                  'mt-1.5 text-[8.5px] xl:text-[9px] tracking-[0.13em] xl:tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-300',
                  isTransparent ? 'text-[#E5D4C0]/90' : 'text-[#A8754E]'
                )}
              >
                {STORE_CONFIG.tagline}
              </span>
            </button>
          </div>

          {/* Center: Editorial Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center lg:flex lg:gap-4 xl:gap-7"
          >
            <button
              type="button"
              onMouseEnter={() => setActiveMegaMenu(null)}
              onClick={() => navigateToPage('home')}
              className={cn(
                'nav-stagger editorial-link py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                page === 'home' ? 'opacity-100' : 'opacity-85'
              )}
            >
              Home
            </button>

            <button
              type="button"
              onMouseEnter={() => handleOpenMenu('shop')}
              onFocus={() => handleOpenMenu('shop')}
              onClick={() => navigateToCollection({ category: 'all' })}
              aria-expanded={activeMegaMenu === 'shop'}
              className={cn(
                'nav-stagger inline-flex items-center gap-1 py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                activeMegaMenu === 'shop' || page === 'shop'
                  ? 'opacity-100'
                  : 'opacity-85'
              )}
            >
              <span>Shop All</span>
              <ChevronDown
                className={cn(
                  'h-3 w-3 transition-transform duration-300',
                  activeMegaMenu === 'shop' && 'rotate-180'
                )}
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => handleOpenMenu('footwear')}
              onFocus={() => handleOpenMenu('footwear')}
              onClick={() =>
                navigateToCollection({ category: 'comfort-shoes' })
              }
              aria-expanded={activeMegaMenu === 'footwear'}
              className={cn(
                'nav-stagger inline-flex items-center gap-1 py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                activeMegaMenu === 'footwear' ? 'opacity-100' : 'opacity-85'
              )}
            >
              <span>Footwear</span>
              <ChevronDown
                className={cn(
                  'h-3 w-3 transition-transform duration-300',
                  activeMegaMenu === 'footwear' && 'rotate-180'
                )}
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMegaMenu(null)}
              onClick={() => navigateToPage('orthotics')}
              className={cn(
                'nav-stagger editorial-link py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                page === 'orthotics' ? 'opacity-100' : 'opacity-85'
              )}
            >
              Orthotics &amp; Arch Support
            </button>

            <button
              type="button"
              onMouseEnter={() => handleOpenMenu('brands')}
              onFocus={() => handleOpenMenu('brands')}
              onClick={() => navigateToPage('brands')}
              aria-expanded={activeMegaMenu === 'brands'}
              className={cn(
                'nav-stagger inline-flex items-center gap-1 py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                activeMegaMenu === 'brands' || page === 'brands'
                  ? 'opacity-100'
                  : 'opacity-85'
              )}
            >
              <span>Brands</span>
              <ChevronDown
                className={cn(
                  'h-3 w-3 transition-transform duration-300',
                  activeMegaMenu === 'brands' && 'rotate-180'
                )}
                strokeWidth={1.5}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMegaMenu(null)}
              onClick={() => navigateToPage('about')}
              className={cn(
                'nav-stagger editorial-link py-1 text-[10px] xl:text-[11px] font-medium tracking-[0.1em] xl:tracking-[0.17em] uppercase whitespace-nowrap transition-opacity hover:opacity-100',
                page === 'about' ? 'opacity-100' : 'opacity-85'
              )}
            >
              About Us
            </button>
          </nav>

          {/* Right: Utility Icons */}
          <div className="nav-stagger flex shrink-0 items-center gap-0.5 sm:gap-1.5 lg:gap-0.5 xl:gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveMegaMenu(null);
                setIsSearchOpen(true);
              }}
              aria-label="Search catalog"
              className="inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={() =>
                showToast({
                  title: 'Account (Visual Placeholder)',
                  subtitle:
                    'Customer accounts and authentication are visual-only in this front-end redesign demo.',
                })
              }
              aria-label="Account (visual preview only)"
              title="Account (visual only)"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.4} />
            </button>

            <button
              type="button"
              onClick={() => navigateToPage('wishlist')}
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.4} />
              <span
                className={cn(
                  'absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-medium tabular-nums transition-colors',
                  wishlistCount > 0
                    ? isTransparent
                      ? 'bg-[#C9AD91] text-[#241713]'
                      : 'bg-[#A8754E] text-[#F8F4ED]'
                    : 'opacity-0'
                )}
              >
                {wishlistCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveMegaMenu(null);
                setIsCartOpen(true);
              }}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-70"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.4} />
              <span
                className={cn(
                  'absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-medium tabular-nums transition-colors',
                  isTransparent
                    ? 'bg-[#F8F4ED] text-[#241713]'
                    : 'bg-[#38251E] text-[#F8F4ED]'
                )}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu Panel */}
        {activeMegaMenu && (
          <div
            ref={megaMenuRef}
            onMouseEnter={() => {
              if (closeTimerRef.current) {
                window.clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
            }}
            className="hidden lg:block w-full border-t border-[#38251E]/10 bg-[#F8F4ED] text-[#38251E] shadow-[0_24px_50px_rgba(36,23,19,0.12)]"
          >
            <div className="mx-auto max-w-[1440px] px-12 py-10">
              {activeMegaMenu === 'shop' && (
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-3 border-r border-[#38251E]/10 pr-6">
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                      Collections
                    </p>
                    <ul className="mt-4 space-y-3">
                      <li>
                        <button
                          type="button"
                          onClick={() => navigateToCollection({ category: 'all' })}
                          className="editorial-link text-sm text-[#38251E] hover:text-[#A8754E]"
                        >
                          Shop All Products
                        </button>
                      </li>
                      {CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <button
                            type="button"
                            onClick={() =>
                              navigateToCollection({ category: cat.slug })
                            }
                            className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                          >
                            {cat.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-3 border-r border-[#38251E]/10 pr-6">
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                      Shop by Width
                    </p>
                    <ul className="mt-4 space-y-3">
                      {ALL_WIDTHS.map((width) => (
                        <li key={width}>
                          <button
                            type="button"
                            onClick={() =>
                              navigateToCollection({ widths: [width] })
                            }
                            className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                          >
                            {width} Fit
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => navigateToInfo('size-guide')}
                      className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#A8754E] hover:text-[#38251E]"
                    >
                      <span>Size &amp; Fit Guide</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="col-span-6 grid grid-cols-2 gap-6">
                    <button
                      type="button"
                      onClick={() =>
                        navigateToCollection({ category: 'comfort-shoes' })
                      }
                      className="group text-left"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EAE0]">
                        <EditorialImage
                          src="./images/product-loafer.jpg"
                          fallback="./images/product-loafer.jpg"
                          alt="Comfort leather loafers"
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg text-[#38251E]">
                        Everyday Comfort Shoes
                      </p>
                      <p className="text-xs text-[#614B40]">
                        Refined silhouettes for lasting ease
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToPage('orthotics')}
                      className="group text-left"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EAE0]">
                        <EditorialImage
                          src="./images/orthotics-hero.jpg"
                          fallback="./images/orthotics-hero.jpg"
                          alt="Orthotic insoles and cork footbeds"
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg text-[#38251E]">
                        Orthotics &amp; Arch Support
                      </p>
                      <p className="text-xs text-[#614B40]">
                        Contoured inserts to complement every step
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {activeMegaMenu === 'footwear' && (
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-3 border-r border-[#38251E]/10 pr-6">
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                      Footwear Categories
                    </p>
                    <ul className="mt-4 space-y-3">
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({ category: 'comfort-shoes' })
                          }
                          className="editorial-link text-sm text-[#38251E]"
                        >
                          Comfort Shoes &amp; Loafers
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({ category: 'walking-shoes' })
                          }
                          className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                        >
                          Walking Shoes &amp; Sneakers
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({
                              category: 'wide-extra-wide',
                            })
                          }
                          className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                        >
                          Wide &amp; Extra-Wide Footwear
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({ search: 'sandals' })
                          }
                          className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                        >
                          Contoured Footbed Sandals
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({ search: 'orthotic' })
                          }
                          className="editorial-link text-sm text-[#38251E]/85 hover:text-[#38251E]"
                        >
                          Orthotic-Friendly Styles
                        </button>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-3 border-r border-[#38251E]/10 pr-6">
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                      Width Preferences
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#614B40]">
                      Because every foot is shaped differently, explore curated
                      styles from narrow to extra-wide.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {ALL_WIDTHS.map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => navigateToCollection({ widths: [w] })}
                          className="border border-[#38251E]/20 px-3 py-2 text-center text-[11px] tracking-[0.12em] uppercase transition-colors hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#F8F4ED]"
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-6 grid grid-cols-2 gap-6">
                    <button
                      type="button"
                      onClick={() =>
                        navigateToCollection({ category: 'walking-shoes' })
                      }
                      className="group text-left"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EAE0]">
                        <EditorialImage
                          src="./images/editorial-walking.jpg"
                          fallback="./images/editorial-walking.jpg"
                          alt="Walking sneakers in stone courtyard"
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg text-[#38251E]">
                        Walking Collection
                      </p>
                      <p className="text-xs text-[#614B40]">
                        Supportive styles for daily movement
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigateToCollection({ category: 'wide-extra-wide' })
                      }
                      className="group text-left"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EAE0]">
                        <EditorialImage
                          src="./images/product-wide-walker.jpg"
                          fallback="./images/product-wide-walker.jpg"
                          alt="Extra-wide nubuck comfort shoes"
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-3 font-serif text-lg text-[#38251E]">
                        Wide &amp; Extra-Wide Edit
                      </p>
                      <p className="text-xs text-[#614B40]">
                        Generous volume without compromising style
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {activeMegaMenu === 'brands' && (
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-3 border-r border-[#38251E]/10 pr-6">
                    <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#A8754E]">
                      Featured Labels
                    </p>
                    <ul className="mt-4 space-y-3">
                      {FEATURED_BRANDS.map((b) => (
                        <li key={b.id}>
                          <button
                            type="button"
                            onClick={() =>
                              navigateToCollection({ brand: b.name })
                            }
                            className="editorial-link text-sm text-[#38251E]"
                          >
                            {b.name}
                          </button>
                        </li>
                      ))}
                      <li>
                        <button
                          type="button"
                          onClick={() =>
                            navigateToCollection({ brand: 'Finn Comfort' })
                          }
                          className="editorial-link text-sm text-[#38251E]/80 hover:text-[#38251E]"
                        >
                          Finn Comfort
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigateToCollection({ brand: 'Naot' })}
                          className="editorial-link text-sm text-[#38251E]/80 hover:text-[#38251E]"
                        >
                          Naot
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => navigateToCollection({ brand: 'SAS' })}
                          className="editorial-link text-sm text-[#38251E]/80 hover:text-[#38251E]"
                        >
                          SAS
                        </button>
                      </li>
                    </ul>
                    <button
                      type="button"
                      onClick={() => navigateToPage('brands')}
                      className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#A8754E] hover:text-[#38251E]"
                    >
                      <span>View All 20+ Brands</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="col-span-9 grid grid-cols-3 gap-6">
                    {FEATURED_BRANDS.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() =>
                          navigateToCollection({ brand: brand.name })
                        }
                        className="group text-left"
                      >
                        <div className="aspect-[5/4] w-full overflow-hidden bg-[#F1EAE0]">
                          <EditorialImage
                            src={brand.image}
                            fallback={brand.fallback}
                            alt={`${brand.name} comfort footwear`}
                            className="transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-3 font-serif text-lg tracking-[0.06em] uppercase text-[#38251E]">
                          {brand.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#614B40]">
                          {brand.tagline}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[70] flex lg:hidden">
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#241713]/55 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-[#F8F4ED] text-[#38251E] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#38251E]/10 px-6 py-5">
              <div>
                <p className="font-serif text-lg font-medium tracking-[0.2em] uppercase">
                  {STORE_CONFIG.brandName}
                </p>
                <p className="mt-0.5 text-[9px] tracking-[0.16em] uppercase text-[#A8754E]">
                  {STORE_CONFIG.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15 text-[#38251E]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="divide-y divide-[#38251E]/10">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToPage('home')}
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>Home</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === 'shop' ? null : 'shop'
                      )
                    }
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>Shop All</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        mobileAccordion === 'shop' && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileAccordion === 'shop' && (
                    <div className="space-y-2.5 pb-4 pl-2">
                      <button
                        type="button"
                        onClick={() => navigateToCollection({ category: 'all' })}
                        className="block text-sm text-[#38251E]"
                      >
                        All Products
                      </button>
                      {CATEGORIES.map((c) => (
                        <button
                          key={c.slug}
                          type="button"
                          onClick={() =>
                            navigateToCollection({ category: c.slug })
                          }
                          className="block text-sm text-[#614B40]"
                        >
                          {c.title}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === 'footwear' ? null : 'footwear'
                      )
                    }
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>Footwear</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        mobileAccordion === 'footwear' && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileAccordion === 'footwear' && (
                    <div className="space-y-2.5 pb-4 pl-2">
                      <button
                        type="button"
                        onClick={() =>
                          navigateToCollection({ category: 'comfort-shoes' })
                        }
                        className="block text-sm text-[#614B40]"
                      >
                        Comfort Shoes
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigateToCollection({ category: 'walking-shoes' })
                        }
                        className="block text-sm text-[#614B40]"
                      >
                        Walking Shoes
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigateToCollection({ category: 'wide-extra-wide' })
                        }
                        className="block text-sm text-[#614B40]"
                      >
                        Wide &amp; Extra-Wide
                      </button>
                      <div className="pt-2">
                        <p className="text-[10px] tracking-[0.16em] uppercase text-[#A8754E]">
                          Shop by Width
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {ALL_WIDTHS.map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() =>
                                navigateToCollection({ widths: [w] })
                              }
                              className="border border-[#38251E]/20 px-2.5 py-1 text-xs"
                            >
                              {w}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToPage('orthotics')}
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>Orthotics &amp; Arch Support</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === 'brands' ? null : 'brands'
                      )
                    }
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>Brands</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        mobileAccordion === 'brands' && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileAccordion === 'brands' && (
                    <div className="space-y-2.5 pb-4 pl-2">
                      {FEATURED_BRANDS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() =>
                            navigateToCollection({ brand: b.name })
                          }
                          className="block text-sm text-[#614B40]"
                        >
                          {b.name}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => navigateToPage('brands')}
                        className="block text-sm font-medium text-[#A8754E]"
                      >
                        Explore All 20+ Brands →
                      </button>
                    </div>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateToPage('about')}
                    className="flex w-full items-center justify-between py-4 font-serif text-2xl"
                  >
                    <span>About Us</span>
                  </button>
                </li>
              </ul>
            </nav>

            <div className="border-t border-[#38251E]/10 bg-[#F1EAE0] px-6 py-5">
              <div className="flex flex-col gap-2.5 text-xs tracking-[0.14em] uppercase">
                <button
                  type="button"
                  onClick={() => navigateToPage('wishlist')}
                  className="flex items-center justify-between py-1"
                >
                  <span>Saved Wishlist</span>
                  <span className="tabular-nums text-[#A8754E]">
                    ({wishlistCount})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateToInfo('size-guide')}
                  className="flex items-center justify-between py-1"
                >
                  <span>Size &amp; Fit Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
