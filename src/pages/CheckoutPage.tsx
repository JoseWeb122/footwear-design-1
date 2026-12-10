import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SAMPLE_PRODUCTS, STORE_CONFIG } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from '../components/EditorialImage';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  shippingMethod: 'standard' | 'express';
  notes: string;
}

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigateToCollection,
    navigateToPage,
  } = useStore();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    region: '',
    postalCode: '',
    shippingMethod: 'standard',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [demoOrderRef, setDemoOrderRef] = useState<string | null>(null);
  const [submittedTotal, setSubmittedTotal] = useState<number>(0);

  const shippingCost =
    form.shippingMethod === 'express'
      ? 18
      : cartSubtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : 10;
  const orderTotal = cartSubtotal + shippingCost;

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.address.trim())
      nextErrors.address = 'Street address is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';
    if (!form.region.trim())
      nextErrors.region = 'State or province is required.';
    if (!form.postalCode.trim())
      nextErrors.postalCode = 'Postal code is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const refCode = `DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedTotal(orderTotal);
    setDemoOrderRef(refCode);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (demoOrderRef) {
    return (
      <div className="min-h-screen bg-[#F8F4ED] pt-36 pb-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#A8754E]/40 bg-[#F1EAE0] text-[#A8754E]">
            <CheckCircle2 className="h-7 w-7" strokeWidth={1.4} />
          </div>
          <p className="mt-6 text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
            Front-End Demo Completed
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#38251E]">
            Thank You, {form.fullName}.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#614B40]">
            Your sample checkout journey has been simulated locally in the
            browser. No real order was placed, no data was transmitted, and no
            payment information was collected.
          </p>

          <div className="mt-8 border border-[#38251E]/12 bg-[#F1EAE0] p-6 text-left text-xs">
            <div className="flex items-center justify-between border-b border-[#38251E]/10 pb-3">
              <span className="tracking-[0.14em] uppercase text-[#614B40]">
                Demo Reference
              </span>
              <span className="font-medium tabular-nums text-[#38251E]">
                {demoOrderRef}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#38251E]/10 py-3">
              <span className="tracking-[0.14em] uppercase text-[#614B40]">
                Simulated Total
              </span>
              <span className="font-medium tabular-nums text-[#38251E]">
                ${submittedTotal.toFixed(0)} (Sample)
              </span>
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="tracking-[0.14em] uppercase text-[#614B40]">
                Demo Destination
              </span>
              <span className="text-[#38251E]">
                {form.city}, {form.region}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'all' })}
              className="btn-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            >
              Continue Browsing
            </button>
            <button
              type="button"
              onClick={() => navigateToPage('home')}
              className="btn-outline-espresso px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F4ED] pt-29 pb-24">
      <div className="border-b border-[#38251E]/10 bg-[#F1EAE0] py-10">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => navigateToCollection({ category: 'all' })}
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#614B40] hover:text-[#38251E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Continue Shopping</span>
          </button>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium tracking-[0.24em] uppercase text-[#A8754E]">
                Front-End Only Preview
              </p>
              <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl font-light text-[#38251E]">
                Checkout Demonstration
              </h1>
            </div>
            <div className="inline-flex items-center gap-2 border border-[#A8754E]/40 bg-[#F8F4ED] px-4 py-2 text-xs text-[#38251E]">
              <Info className="h-4 w-4 shrink-0 text-[#A8754E]" />
              <span>Demo experience — no payment processing</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 pt-12 sm:px-8 lg:px-12">
        {cart.length === 0 ? (
          <div className="border border-[#38251E]/12 bg-[#F1EAE0]/70 px-6 py-20 text-center">
            <h2 className="font-serif text-3xl text-[#38251E]">
              Your demo shopping bag is empty.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#614B40]">
              Add sample footwear or orthotics to preview the checkout journey.
            </p>
            <button
              type="button"
              onClick={() => navigateToCollection({ category: 'all' })}
              className="btn-espresso mt-7 px-8 py-3.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            >
              Explore Sample Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Contact & Shipping Demo Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-10 lg:col-span-7"
            >
              {/* Section 1: Contact */}
              <section className="border-b border-[#38251E]/12 pb-10">
                <h2 className="font-serif text-2xl text-[#38251E]">
                  1. Contact Information (Demo)
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-name"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Sample Customer"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="co-email"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="customer@example.com"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="co-phone"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      Phone (Optional)
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="Optional placeholder"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Shipping */}
              <section className="border-b border-[#38251E]/12 pb-10">
                <h2 className="font-serif text-2xl text-[#38251E]">
                  2. Shipping Address (Demo)
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-6">
                  <div className="sm:col-span-6">
                    <label
                      htmlFor="co-address"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      Street Address *
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="123 Example Avenue"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.address}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-city"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      City *
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="City"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-region"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      State / Province *
                    </label>
                    <input
                      id="co-region"
                      type="text"
                      value={form.region}
                      onChange={(e) => updateField('region', e.target.value)}
                      placeholder="State"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.region && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.region}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-postal"
                      className="block text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]"
                    >
                      Postal Code *
                    </label>
                    <input
                      id="co-postal"
                      type="text"
                      value={form.postalCode}
                      onChange={(e) =>
                        updateField('postalCode', e.target.value)
                      }
                      placeholder="00000"
                      className="mt-2 w-full border border-[#38251E]/25 bg-white/60 px-4 py-3 text-sm text-[#38251E] focus:border-[#38251E] focus:outline-none"
                    />
                    {errors.postalCode && (
                      <p className="mt-1.5 text-xs text-[#A8754E]">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>
                </div>

                {/* Shipping Method */}
                <div className="mt-7 space-y-3">
                  <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#614B40]">
                    Delivery Method (Sample Rates)
                  </p>
                  <label className="flex cursor-pointer items-center justify-between border border-[#38251E]/20 bg-[#F1EAE0]/60 p-4">
                    <span className="flex items-center gap-3 text-sm text-[#38251E]">
                      <input
                        type="radio"
                        name="shipping"
                        checked={form.shippingMethod === 'standard'}
                        onChange={() =>
                          updateField('shippingMethod', 'standard')
                        }
                        className="accent-[#38251E]"
                      />
                      <span>
                        Standard Ground{' '}
                        <span className="text-xs text-[#614B40]">
                          (4–6 business days · sample)
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-medium tabular-nums text-[#38251E]">
                      {cartSubtotal >= STORE_CONFIG.freeShippingThreshold
                        ? 'Complimentary'
                        : '$10'}
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center justify-between border border-[#38251E]/20 bg-[#F1EAE0]/60 p-4">
                    <span className="flex items-center gap-3 text-sm text-[#38251E]">
                      <input
                        type="radio"
                        name="shipping"
                        checked={form.shippingMethod === 'express'}
                        onChange={() =>
                          updateField('shippingMethod', 'express')
                        }
                        className="accent-[#38251E]"
                      />
                      <span>
                        Express Delivery{' '}
                        <span className="text-xs text-[#614B40]">
                          (2 business days · sample)
                        </span>
                      </span>
                    </span>
                    <span className="text-xs font-medium tabular-nums text-[#38251E]">
                      $18
                    </span>
                  </label>
                </div>
              </section>

              {/* Section 3: Explicit Demo Payment Notice (NO real payment input) */}
              <section>
                <h2 className="font-serif text-2xl text-[#38251E]">
                  3. Payment (Disabled in Demo)
                </h2>
                <div className="mt-4 flex items-start gap-3.5 border border-[#C9AD91] bg-[#F1EAE0] p-5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A8754E]" />
                  <div className="text-xs leading-relaxed text-[#38251E]">
                    <p className="font-medium tracking-[0.08em] uppercase">
                      Front-End Demonstration Only
                    </p>
                    <p className="mt-1 text-[#614B40]">
                      This checkout preview intentionally omits payment card
                      inputs and does not collect, store, or transmit payment
                      information. Connect your verified e-commerce payment
                      gateway when integrating a production backend.
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-espresso mt-8 w-full py-4 text-[11px] font-medium tracking-[0.2em] uppercase"
                >
                  Complete Demo Order — ${orderTotal.toFixed(0)} (Sample)
                </button>
              </section>
            </form>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-36 border border-[#38251E]/12 bg-[#F1EAE0] p-6 sm:p-8">
                <h2 className="font-serif text-2xl text-[#38251E]">
                  Order Summary
                </h2>
                <ul className="mt-6 divide-y divide-[#38251E]/10">
                  {cart.map((item) => {
                    const product = SAMPLE_PRODUCTS.find(
                      (p) => p.id === item.productId
                    );
                    if (!product) return null;
                    return (
                      <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                        <div className="h-20 w-24 shrink-0 overflow-hidden border border-[#38251E]/10 bg-[#F8F4ED]">
                          <EditorialImage
                            src={product.images[0].src}
                            fallback={product.images[0].fallback}
                            alt={product.images[0].alt}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-base leading-snug text-[#38251E]">
                              {product.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#A99583] hover:text-[#38251E]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#614B40]">
                            {item.colorName} · {item.width} · Size {item.size}
                          </p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="flex items-center border border-[#38251E]/20 bg-[#F8F4ED]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.key,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="px-2 py-1"
                              >
                                <Minus className="h-2.5 w-2.5" />
                              </button>
                              <span className="px-2 text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.key,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="px-2 py-1"
                              >
                                <Plus className="h-2.5 w-2.5" />
                              </button>
                            </div>
                            <span className="text-xs font-medium tabular-nums text-[#38251E]">
                              ${(product.price * item.quantity).toFixed(0)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 space-y-3 border-t border-[#38251E]/12 pt-5 text-xs">
                  <div className="flex justify-between text-[#614B40]">
                    <span>Subtotal (Sample)</span>
                    <span className="tabular-nums text-[#38251E]">
                      ${cartSubtotal.toFixed(0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#614B40]">
                    <span>Demo Shipping</span>
                    <span className="tabular-nums text-[#38251E]">
                      {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#38251E]/12 pt-3 text-sm font-medium text-[#38251E]">
                    <span>Sample Total</span>
                    <span className="font-serif text-2xl font-normal tabular-nums">
                      ${orderTotal.toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
