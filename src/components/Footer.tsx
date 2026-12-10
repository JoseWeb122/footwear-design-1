import React, { useState } from 'react';
import { ArrowRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const {
    navigateToCollection,
    navigateToPage,
    navigateToInfo,
    newsletterSubscribedEmail,
    subscribeNewsletter,
    showToast,
  } = useStore();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    subscribeNewsletter(trimmed);
    setEmail('');
  };

  const handleSocialPlaceholder = (network: string) => {
    showToast({
      title: `${network} Placeholder`,
      subtitle: STORE_CONFIG.placeholders.socialNote,
    });
  };

  return (
    <footer className="border-t border-[#C9AD91]/20 bg-[#241713] text-[#F8F4ED]">
      {/* Upper Editorial Band: Brand + Newsletter */}
      <div className="border-b border-[#F8F4ED]/10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-16 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.18em] uppercase text-[#F8F4ED]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-[#C9AD91]">
              {STORE_CONFIG.tagline}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E5D4C0]/75">
              Curated comfort footwear, supportive orthotics, and extended width
              options from narrow to extra-wide. Crafted to make every step feel
              considered.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-10">
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              The Comfort Journal — Newsletter (Demo)
            </p>
            <p className="mt-2 text-sm text-[#E5D4C0]/80">
              Receive seasonal footwear arrivals, fit guides, and curated brand
              highlights.
            </p>

            {newsletterSubscribedEmail ? (
              <div className="mt-5 flex items-center gap-3 border border-[#C9AD91]/40 bg-[#38251E]/60 px-4 py-3.5 text-xs text-[#F8F4ED]">
                <Check className="h-4 w-4 shrink-0 text-[#C9AD91]" />
                <span>
                  Thank you — <strong className="font-medium">{newsletterSubscribedEmail}</strong> has been saved in this front-end demo session.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mt-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 border border-[#F8F4ED]/25 bg-transparent px-4 py-3 text-sm text-[#F8F4ED] placeholder:text-[#E5D4C0]/45 focus:border-[#C9AD91] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#C9AD91] px-7 py-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#241713] transition-colors hover:bg-[#E5D4C0]"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-xs text-[#E5D4C0]" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Columns + Contact Placeholders */}
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:grid-cols-12">
          {/* SHOP */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              Shop
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-[#E5D4C0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection({ category: 'all' })}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigateToCollection({ category: 'comfort-shoes' })
                  }
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Comfort Shoes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigateToCollection({ category: 'walking-shoes' })
                  }
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Walking Shoes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('orthotics')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Orthotics
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigateToCollection({ category: 'wide-extra-wide' })
                  }
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Wide &amp; Extra-Wide
                </button>
              </li>
            </ul>
          </div>

          {/* BRANDS */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              Brands
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-[#E5D4C0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection({ brand: 'Birkenstock' })}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Birkenstock
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection({ brand: 'Mephisto' })}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Mephisto
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection({ brand: 'New Balance' })}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  New Balance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('brands')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  All Brands (20+)
                </button>
              </li>
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              Customer Care
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-[#E5D4C0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToInfo('contact')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToInfo('shipping')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToInfo('returns')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToInfo('faq')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToInfo('size-guide')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Size &amp; Fit Guide
                </button>
              </li>
            </ul>
          </div>

          {/* ABOUT */}
          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              About
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-[#E5D4C0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPage('about')}
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    navigateToPage('about', { scrollToId: 'commitment' })
                  }
                  className="transition-colors hover:text-[#F8F4ED]"
                >
                  Our Commitment to Comfort
                </button>
              </li>
            </ul>
          </div>

          {/* CONTACT PLACEHOLDERS & SOCIAL */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4 lg:border-l lg:border-[#F8F4ED]/10 lg:pl-10">
            <h3 className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#C9AD91]">
              Store Details (Placeholders)
            </h3>
            <ul className="mt-5 space-y-3 text-xs text-[#E5D4C0]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9AD91]" />
                <span>
                  {STORE_CONFIG.placeholders.addressLine1}
                  <br />
                  {STORE_CONFIG.placeholders.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#C9AD91]" />
                <span>{STORE_CONFIG.placeholders.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#C9AD91]" />
                <span>{STORE_CONFIG.placeholders.email}</span>
              </li>
            </ul>

            {/* Social Media Icon Placeholders */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Instagram')}
                aria-label="Instagram placeholder"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F8F4ED]/20 text-[#E5D4C0] transition-colors hover:border-[#C9AD91] hover:text-[#C9AD91]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('Facebook')}
                aria-label="Facebook placeholder"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F8F4ED]/20 text-[#E5D4C0] transition-colors hover:border-[#C9AD91] hover:text-[#C9AD91]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M15 4h-2a4 4 0 0 0-4 4v3H6v3.5h3V20h3.5v-5.5H16l.5-3.5h-4V8a.8.8 0 0 1 .8-.8H16V4h-1z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => handleSocialPlaceholder('YouTube')}
                aria-label="YouTube placeholder"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#F8F4ED]/20 text-[#E5D4C0] transition-colors hover:border-[#C9AD91] hover:text-[#C9AD91]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
                  <polygon points="10,9 15.5,12 10,15" fill="currentColor" stroke="none" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Demo Notice Bar */}
      <div className="border-t border-[#F8F4ED]/10 bg-[#1D120F]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 py-5 text-[11px] text-[#E5D4C0]/60 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName} (Front-End
            Redesign Concept · Sample Catalog Data).
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => navigateToInfo('privacy')}
              className="transition-colors hover:text-[#F8F4ED]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => navigateToInfo('terms')}
              className="transition-colors hover:text-[#F8F4ED]"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
