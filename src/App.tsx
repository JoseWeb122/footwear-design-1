import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { ToastContainer } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BrandsPage } from './pages/BrandsPage';
import { OrthoticsPage } from './pages/OrthoticsPage';
import { AboutPage } from './pages/AboutPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InfoPage } from './pages/InfoPage';

const AppShell: React.FC = () => {
  const { page, routeKey } = useStore();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    });

    return () => ctx.revert();
  }, [routeKey]);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'brands':
        return <BrandsPage />;
      case 'orthotics':
        return <OrthoticsPage />;
      case 'about':
        return <AboutPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'info':
        return <InfoPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F4ED] text-[#38251E]">
      <Header />
      <main ref={mainRef} key={routeKey} className="flex-1">
        {renderPage()}
      </main>
      <Footer />

      {/* Global Interactive Overlays */}
      <QuickViewModal />
      <CartDrawer />
      <SearchOverlay />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

export default App;
