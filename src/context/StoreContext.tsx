import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SAMPLE_PRODUCTS } from '../data/catalog';
import {
  CartItem,
  CategorySlug,
  FilterState,
  InfoPageSlug,
  OrthoticSubcategory,
  PageName,
  Product,
  ShoeWidth,
  ToastMessage,
} from '../types/store';

export type MegaMenuKey = 'shop' | 'footwear' | 'brands' | null;

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'all',
  brand: 'All',
  widths: [],
  minPrice: 0,
  maxPrice: 400,
  orthoticSubcategory: 'all',
  sortBy: 'featured',
};

const STORAGE_KEYS = {
  cart: 'calder_sole_demo_cart_v1',
  wishlist: 'calder_sole_demo_wishlist_v1',
};

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface StoreContextValue {
  // Navigation & Routing
  page: PageName;
  activeProductSlug: string;
  activeInfoSlug: InfoPageSlug;
  routeKey: string;
  navigateToPage: (nextPage: PageName, options?: { scrollToId?: string }) => void;
  navigateToCollection: (overrides?: Partial<FilterState>) => void;
  navigateToProduct: (slug: string) => void;
  navigateToInfo: (slug: InfoPageSlug) => void;

  // Products & Filters
  products: Product[];
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  toggleWidthFilter: (width: ShoeWidth) => void;
  resetFilters: () => void;
  filteredProducts: Product[];
  activeFilterCount: number;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (params: {
    product: Product;
    colorName: string;
    colorHex: string;
    width: ShoeWidth;
    size: string;
    quantity?: number;
    openDrawer?: boolean;
  }) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  // Wishlist
  wishlistIds: string[];
  wishlistCount: number;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;

  // Quick View
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  // Search Overlay
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Header Menus
  activeMegaMenu: MegaMenuKey;
  setActiveMegaMenu: (menu: MegaMenuKey) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  // Newsletter UI
  newsletterSubscribedEmail: string | null;
  subscribeNewsletter: (email: string) => void;

  // Toasts
  toasts: ToastMessage[];
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [page, setPage] = useState<PageName>('home');
  const [activeProductSlug, setActiveProductSlug] = useState<string>(
    SAMPLE_PRODUCTS[0].slug
  );
  const [activeInfoSlug, setActiveInfoSlug] = useState<InfoPageSlug>('size-guide');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsletterSubscribedEmail, setNewsletterSubscribedEmail] = useState<
    string | null
  >(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastIdRef = useRef(1);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in demo mode
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.wishlist,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage quota issues in demo mode
    }
  }, [wishlistIds]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  const closeAllOverlays = useCallback(() => {
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setQuickViewProduct(null);
  }, []);

  // Sync simple URL hash for intuitive browser back/forward support
  const applyHash = useCallback((hash: string) => {
    const cleaned = hash.replace(/^#\/?/, '');
    if (!cleaned || cleaned === 'home') {
      setPage('home');
      return;
    }
    const [segment, param] = cleaned.split('/');
    switch (segment) {
      case 'shop':
        setPage('shop');
        break;
      case 'product':
        if (param && SAMPLE_PRODUCTS.some((p) => p.slug === param)) {
          setActiveProductSlug(param);
        }
        setPage('product');
        break;
      case 'orthotics':
        setPage('orthotics');
        break;
      case 'brands':
        setPage('brands');
        break;
      case 'about':
        setPage('about');
        break;
      case 'wishlist':
        setPage('wishlist');
        break;
      case 'checkout':
        setPage('checkout');
        break;
      case 'info':
        if (
          param &&
          [
            'contact',
            'shipping',
            'returns',
            'faq',
            'size-guide',
            'privacy',
            'terms',
          ].includes(param)
        ) {
          setActiveInfoSlug(param as InfoPageSlug);
        }
        setPage('info');
        break;
      default:
        setPage('home');
    }
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      applyHash(window.location.hash);
    }
    const onHashChange = () => applyHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyHash]);

  const setHashSilently = (nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const navigateToPage = useCallback(
    (nextPage: PageName, options?: { scrollToId?: string }) => {
      closeAllOverlays();
      setIsCartOpen(false);
      setPage(nextPage);
      setHashSilently(nextPage === 'home' ? '#/' : `#/${nextPage}`);

      if (options?.scrollToId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.scrollToId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 90);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [closeAllOverlays]
  );

  const navigateToCollection = useCallback(
    (overrides?: Partial<FilterState>) => {
      closeAllOverlays();
      setIsCartOpen(false);
      setFilters({
        ...DEFAULT_FILTERS,
        ...overrides,
      });
      setPage('shop');
      setHashSilently('#/shop');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [closeAllOverlays]
  );

  const navigateToProduct = useCallback(
    (slug: string) => {
      closeAllOverlays();
      setIsCartOpen(false);
      setActiveProductSlug(slug);
      setPage('product');
      setHashSilently(`#/product/${slug}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [closeAllOverlays]
  );

  const navigateToInfo = useCallback(
    (slug: InfoPageSlug) => {
      closeAllOverlays();
      setIsCartOpen(false);
      setActiveInfoSlug(slug);
      setPage('info');
      setHashSilently(`#/info/${slug}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [closeAllOverlays]
  );

  const updateFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const toggleWidthFilter = useCallback((width: ShoeWidth) => {
    setFilters((prev) => ({
      ...prev,
      widths: prev.widths.includes(width)
        ? prev.widths.filter((w) => w !== width)
        : [...prev.widths, width],
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const list = SAMPLE_PRODUCTS.filter((product) => {
      if (
        filters.category !== 'all' &&
        !product.collections.includes(
          filters.category as Exclude<CategorySlug, 'all'>
        )
      ) {
        return false;
      }

      if (
        filters.orthoticSubcategory !== 'all' &&
        product.orthoticSubcategory !==
          (filters.orthoticSubcategory as OrthoticSubcategory)
      ) {
        return false;
      }

      if (
        filters.brand !== 'All' &&
        product.brand.toLowerCase() !== filters.brand.toLowerCase()
      ) {
        return false;
      }

      if (
        filters.widths.length > 0 &&
        !filters.widths.some((w) => product.widths.includes(w))
      ) {
        return false;
      }

      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.brand,
          product.subtitle,
          product.description,
          product.category.replace('-', ' '),
          product.widthLabel,
          ...product.widths,
          ...product.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search.trim()) count += 1;
    if (filters.category !== 'all') count += 1;
    if (filters.brand !== 'All') count += 1;
    if (filters.orthoticSubcategory !== 'all') count += 1;
    if (filters.minPrice > 0 || filters.maxPrice < 400) count += 1;
    count += filters.widths.length;
    return count;
  }, [filters]);

  const addToCart = useCallback(
    ({
      product,
      colorName,
      colorHex,
      width,
      size,
      quantity = 1,
      openDrawer = false,
    }: {
      product: Product;
      colorName: string;
      colorHex: string;
      width: ShoeWidth;
      size: string;
      quantity?: number;
      openDrawer?: boolean;
    }) => {
      const key = `${product.id}__${colorName}__${width}__${size}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            colorName,
            colorHex,
            width,
            size,
            quantity,
          },
        ];
      });

      if (openDrawer) {
        setQuickViewProduct(null);
        setIsCartOpen(true);
      } else {
        showToast({
          title: `Added to Shopping Bag`,
          subtitle: `${product.brand} ${product.name} · ${size} · ${width}`,
          actionLabel: 'View Bag',
          onAction: () => setIsCartOpen(true),
        });
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = SAMPLE_PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const exists = wishlistIds.includes(product.id);
      setWishlistIds((prev) =>
        prev.includes(product.id)
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id]
      );
      showToast({
        title: exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
        subtitle: `${product.brand} — ${product.name}`,
        actionLabel: exists ? undefined : 'View Wishlist',
        onAction: exists ? undefined : () => navigateToPage('wishlist'),
      });
    },
    [wishlistIds, navigateToPage, showToast]
  );

  const openQuickView = useCallback((product: Product) => {
    setActiveMegaMenu(null);
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      setNewsletterSubscribedEmail(email);
      showToast({
        title: 'Newsletter Subscription Recorded',
        subtitle: `Demo confirmation for ${email}.`,
      });
    },
    [showToast]
  );

  const routeKey = `${page}-${activeProductSlug}-${activeInfoSlug}`;

  const value: StoreContextValue = {
    page,
    activeProductSlug,
    activeInfoSlug,
    routeKey,
    navigateToPage,
    navigateToCollection,
    navigateToProduct,
    navigateToInfo,
    products: SAMPLE_PRODUCTS,
    filters,
    updateFilter,
    toggleWidthFilter,
    resetFilters,
    filteredProducts,
    activeFilterCount,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlistIds,
    wishlistCount: wishlistIds.length,
    isWishlisted,
    toggleWishlist,
    quickViewProduct,
    openQuickView,
    closeQuickView,
    isSearchOpen,
    setIsSearchOpen,
    activeMegaMenu,
    setActiveMegaMenu,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    newsletterSubscribedEmail,
    subscribeNewsletter,
    toasts,
    showToast,
    dismissToast,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
