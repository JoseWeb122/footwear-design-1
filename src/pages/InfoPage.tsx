import React, { useState } from 'react';
import { Check, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { STORE_CONFIG, WIDTH_OPTIONS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { InfoPageSlug, ShoeWidth } from '../types/store';
import { cn } from '../utils/cn';
import { FootFitIllustration } from '../components/FootFitIllustration';

const INFO_NAV: { slug: InfoPageSlug; label: string }[] = [
  { slug: 'size-guide', label: 'Size & Fit Guide' },
  { slug: 'contact', label: 'Contact Us' },
  { slug: 'shipping', label: 'Shipping Information' },
  { slug: 'returns', label: 'Returns & Exchanges' },
  { slug: 'faq', label: 'FAQ' },
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'terms', label: 'Terms of Use' },
];

const FAQ_ITEMS = [
  {
    q: 'What shoe widths are available in the catalog?',
    a: 'Our collection highlights footwear across Narrow, Medium, Wide, and Extra-Wide width categories so customers can browse silhouettes suited to their individual foot shape.',
  },
  {
    q: 'Do you carry orthotics and arch support insoles?',
    a: 'Yes. Explore our dedicated Orthotics & Arch Support section featuring contoured arch supports, full-length orthotic insoles, and everyday cushioning inserts designed to pair with removable-footbed footwear.',
  },
  {
    q: 'Does this website provide medical foot assessments?',
    a: 'No. Our interactive width selector and sizing guide are general comfort browsing tools only and do not provide medical or podiatric diagnosis.',
  },
  {
    q: 'Are product prices and inventory live?',
    a: 'No — this website is an interactive front-end redesign demonstration using structured, editable sample product data. No real transactions or payment processing occur.',
  },
];

export const InfoPage: React.FC = () => {
  const { activeInfoSlug, navigateToInfo, navigateToCollection, showToast } =
    useStore();

  const [guideWidth, setGuideWidth] = useState<ShoeWidth>('Medium');
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Demo Contact Form
  const [cName, setCName] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMessage, setCMessage] = useState('');
  const [cError, setCError] = useState<string | null>(null);
  const [cSent, setCSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cEmail.trim() || !cMessage.trim()) {
      setCError('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) {
      setCError('Please enter a valid email address.');
      return;
    }
    setCError(null);
    setCSent(true);
    showToast({
      title: 'Demo Inquiry Submitted',
      subtitle: 'Form validated locally — no email was transmitted.',
    });
  };

  const currentLabel =
    INFO_NAV.find((i) => i.slug === activeInfoSlug)?.label || 'Customer Care';

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      <div className="border-b border-[#38251E]/10 bg-[#F1EAE0] py-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
            Customer Care &amp; Information
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#38251E]">
            {currentLabel}
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 pt-12 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Sidebar Links */}
        <aside className="lg:col-span-3">
          <nav className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:divide-y lg:divide-[#38251E]/10 lg:border-y lg:border-[#38251E]/10">
            {INFO_NAV.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => navigateToInfo(item.slug)}
                className={cn(
                  'border px-3.5 py-2 text-left text-xs tracking-[0.1em] uppercase transition-colors lg:border-0 lg:px-2 lg:py-3.5',
                  activeInfoSlug === item.slug
                    ? 'border-[#38251E] bg-[#38251E] text-[#F8F4ED] lg:bg-transparent lg:font-semibold lg:text-[#A8754E]'
                    : 'border-[#38251E]/15 text-[#614B40] hover:text-[#38251E]'
                )}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {activeInfoSlug === 'size-guide' && (
            <div className="space-y-10">
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl text-[#38251E]">
                  Understanding Shoe Widths
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#614B40]">
                  Proper fit considers both length and width across the ball of
                  the foot and instep. Use the reference below to explore how
                  Narrow, Medium, Wide, and Extra-Wide profiles compare.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  {WIDTH_OPTIONS.map((w) => (
                    <div
                      key={w.id}
                      onClick={() => setGuideWidth(w.id)}
                      className={cn(
                        'cursor-pointer border p-5 transition-colors',
                        guideWidth === w.id
                          ? 'border-[#38251E] bg-[#F1EAE0]'
                          : 'border-[#38251E]/12 bg-[#F8F4ED] hover:border-[#38251E]/40'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif text-2xl text-[#38251E]">
                          {w.title}{' '}
                          <span className="font-sans text-xs text-[#A8754E]">
                            ({w.code})
                          </span>
                        </h3>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToCollection({ widths: [w.id] });
                          }}
                          className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#38251E] underline underline-offset-4 hover:text-[#A8754E]"
                        >
                          Shop {w.title}
                        </button>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#614B40]">
                        {w.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-5">
                  <FootFitIllustration activeWidth={guideWidth} />
                </div>
              </div>
            </div>
          )}

          {activeInfoSlug === 'contact' && (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <h2 className="font-serif text-3xl text-[#38251E]">
                  Visit or Reach Out
                </h2>
                <p className="text-sm leading-relaxed text-[#614B40]">
                  Contact details below are editable placeholders prepared for
                  the final retail launch.
                </p>
                <div className="space-y-4 border border-[#38251E]/12 bg-[#F1EAE0] p-6 text-xs text-[#38251E]">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8754E]" />
                    <span>
                      {STORE_CONFIG.placeholders.addressLine1}
                      <br />
                      {STORE_CONFIG.placeholders.addressLine2}
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#A8754E]" />
                    <span>{STORE_CONFIG.placeholders.phone}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#A8754E]" />
                    <span>{STORE_CONFIG.placeholders.email}</span>
                  </p>
                  <p className="border-t border-[#38251E]/10 pt-3 text-[#614B40]">
                    Hours: {STORE_CONFIG.placeholders.hours}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-serif text-3xl text-[#38251E]">
                  Send a Message (Demo Form)
                </h2>
                {cSent ? (
                  <div className="mt-5 flex items-start gap-3 border border-[#C9AD91] bg-[#F1EAE0] p-6 text-sm text-[#38251E]">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#A8754E]" />
                    <div>
                      <p className="font-medium">
                        Thank you — demo inquiry recorded locally.
                      </p>
                      <p className="mt-1 text-xs text-[#614B40]">
                        No backend message was sent in this front-end redesign.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setCSent(false);
                          setCName('');
                          setCEmail('');
                          setCMessage('');
                        }}
                        className="mt-3 text-xs underline underline-offset-4"
                      >
                        Send another sample note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="mt-5 space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={cName}
                        onChange={(e) => setCName(e.target.value)}
                        className="mt-1.5 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm focus:border-[#38251E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={cEmail}
                        onChange={(e) => setCEmail(e.target.value)}
                        className="mt-1.5 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm focus:border-[#38251E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                        Message *
                      </label>
                      <textarea
                        rows={4}
                        value={cMessage}
                        onChange={(e) => setCMessage(e.target.value)}
                        className="mt-1.5 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm focus:border-[#38251E] focus:outline-none"
                      />
                    </div>
                    {cError && (
                      <p className="text-xs text-[#A8754E]" role="alert">
                        {cError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="btn-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
                    >
                      Submit Demo Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {activeInfoSlug === 'faq' && (
            <div className="max-w-3xl divide-y divide-[#38251E]/12 border-y border-[#38251E]/12">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between py-5 text-left"
                    >
                      <span className="font-serif text-2xl text-[#38251E]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-[#A8754E] transition-transform',
                          open && 'rotate-180'
                        )}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm leading-relaxed text-[#614B40]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeInfoSlug === 'shipping' && (
            <div className="max-w-2xl space-y-5 text-sm leading-relaxed text-[#614B40]">
              <h2 className="font-serif text-3xl text-[#38251E]">
                Shipping Information (Placeholder Policy)
              </h2>
              <p>
                Replace this placeholder section with your verified shipping
                regions, carrier partners, handling windows, and rates before
                going live.
              </p>
              <div className="border border-[#38251E]/12 bg-[#F1EAE0] p-6 space-y-2 text-xs text-[#38251E]">
                <p>• Standard Ground (Sample): 4–6 business days — $10 (Complimentary over $150 sample threshold)</p>
                <p>• Express Delivery (Sample): 2 business days — $18</p>
                <p>• In-Store Pickup (Placeholder): [Specify pickup availability]</p>
              </div>
            </div>
          )}

          {activeInfoSlug === 'returns' && (
            <div className="max-w-2xl space-y-5 text-sm leading-relaxed text-[#614B40]">
              <h2 className="font-serif text-3xl text-[#38251E]">
                Returns &amp; Exchanges (Placeholder Policy)
              </h2>
              <p>
                Replace this placeholder text with your official store return
                window, unworn footwear requirements, width exchange guidance,
                and orthotic insole return rules.
              </p>
            </div>
          )}

          {activeInfoSlug === 'privacy' && (
            <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-[#614B40]">
              <h2 className="font-serif text-3xl text-[#38251E]">
                Privacy Policy (Demo Placeholder)
              </h2>
              <p>
                This interactive website is a front-end-only design concept. It
                stores demo shopping bag and wishlist selections locally in your
                browser and does not collect, transmit, or process personal or
                payment information on any external backend server.
              </p>
              <p>
                Insert your organization’s complete, legally reviewed Privacy
                Policy prior to production deployment.
              </p>
            </div>
          )}

          {activeInfoSlug === 'terms' && (
            <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-[#614B40]">
              <h2 className="font-serif text-3xl text-[#38251E]">
                Terms of Use (Demo Placeholder)
              </h2>
              <p>
                All product listings, prices, availability notes, customer
                testimonials, and contact information presented in this preview
                are sample placeholder content created for front-end redesign
                demonstration.
              </p>
              <p>
                Insert your verified Terms of Service and storefront policies
                before launching publicly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
