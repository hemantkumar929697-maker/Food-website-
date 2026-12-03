import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Info, Loader2, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CheckoutPage: React.FC = () => {
  const { cart, products, cartTotals, appliedCoupon, currentUser, placeOrder, navigate } =
    useStore();

  const [fullName, setFullName] = useState(currentUser?.name ?? '');
  const [email, setEmail] = useState(currentUser?.email ?? '');
  const [phone, setPhone] = useState(currentUser?.phone ?? '');
  const [street, setStreet] = useState(currentUser?.address ?? '');
  const [city, setCity] = useState(currentUser?.city ?? 'New York');
  const [postalCode, setPostalCode] = useState(currentUser?.postalCode ?? '');
  const [deliveryWindow, setDeliveryWindow] = useState('Priority 35–45 mins');
  const [paymentOption, setPaymentOption] = useState<'card' | 'apple' | 'cod'>('card');
  const [cardLastFour, setCardLastFour] = useState('4242');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF8F4] min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold">Your bag is empty</h1>
        <p className="text-sm text-[#141416]/65 max-w-md">
          Add dishes from the Gourmet House menu before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('menu')}
          className="rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4]"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      nextErrors.email = 'Please enter a valid email address.';
    if (phone.trim().length < 7) nextErrors.phone = 'Please enter a valid phone number.';
    if (street.trim().length < 5) nextErrors.street = 'Please enter your street address.';
    if (city.trim().length < 2) nextErrors.city = 'City is required.';
    if (postalCode.trim().length < 4) nextErrors.postalCode = 'Postal code is required.';
    if (paymentOption === 'card' && !/^\d{4}$/.test(cardLastFour.trim()))
      nextErrors.cardLastFour = 'Enter any 4 demo digits (e.g. 4242).';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;
    setSubmitting(true);

    const paymentLabel =
      paymentOption === 'card'
        ? `Simulated Demo Card •••• ${cardLastFour}`
        : paymentOption === 'apple'
          ? 'Simulated Apple Pay (Demo)'
          : 'Cash on Delivery (Demo)';

    window.setTimeout(() => {
      const created = placeOrder({
        customerName: fullName.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        deliveryAddress: `${street.trim()}, ${city.trim()} ${postalCode.trim()}`,
        deliveryWindow,
        paymentMethod: paymentLabel,
        notes: notes.trim() || undefined,
      });
      setSubmitting(false);
      navigate('confirmation', { orderId: created.id });
    }, 850);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('cart')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/65 hover:text-[#9E782E] mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Bag
        </button>

        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              Simulated Demo Checkout
            </p>
            <h1 className="font-serif text-4xl font-semibold mt-1">Complete Your Order</h1>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-[#C59B49]/40 bg-[#F2EDE3] px-4 py-2 text-xs text-[#141416]">
            <Info className="h-4 w-4 text-[#9E782E] shrink-0" />
            <span>Demo Payment Simulation — No real card or financial charge occurs.</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Customer & Delivery Information */}
            <div className="rounded-2xl border border-[#141416]/10 bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl font-semibold">1. Guest & Delivery Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="co-name" className="block text-xs font-semibold mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Evelyn Sinclair"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.fullName && <p className="text-xs text-[#8E2A2A] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="co-email" className="block text-xs font-semibold mb-1.5">
                    Email for Receipt
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@domain.com"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-[#8E2A2A] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="co-phone" className="block text-xs font-semibold mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0148"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.phone && <p className="text-xs text-[#8E2A2A] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="co-window" className="block text-xs font-semibold mb-1.5">
                    Delivery Window
                  </label>
                  <select
                    id="co-window"
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    className="w-full rounded-lg border border-[#141416]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  >
                    <option value="Priority 35–45 mins">Priority 35–45 mins</option>
                    <option value="Evening 7:00 PM">Evening 7:00 PM</option>
                    <option value="Evening 8:00 PM">Evening 8:00 PM</option>
                    <option value="Evening 9:00 PM">Evening 9:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="co-street" className="block text-xs font-semibold mb-1.5">
                  Street Address & Suite
                </label>
                <input
                  id="co-street"
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="742 Madison Avenue, Apt 14B"
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
                {errors.street && <p className="text-xs text-[#8E2A2A] mt-1">{errors.street}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="co-city" className="block text-xs font-semibold mb-1.5">
                    City
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.city && <p className="text-xs text-[#8E2A2A] mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="co-zip" className="block text-xs font-semibold mb-1.5">
                    Postal Code
                  </label>
                  <input
                    id="co-zip"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10065"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.postalCode && <p className="text-xs text-[#8E2A2A] mt-1">{errors.postalCode}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="co-notes" className="block text-xs font-semibold mb-1.5">
                  Chef or Concierge Notes (Optional)
                </label>
                <textarea
                  id="co-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Allergy reminders, gate code, or tableware preference..."
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
              </div>
            </div>

            {/* Simulated Payment Selector */}
            <div className="rounded-2xl border border-[#141416]/10 bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-serif text-2xl font-semibold">2. Simulated Payment Method</h2>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#141416]/60">
                  <Lock className="h-3.5 w-3.5 text-[#9E782E]" />
                  Demo Mode Only
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'card' as const, label: 'Simulated Card' },
                  { id: 'apple' as const, label: 'Demo Express Pay' },
                  { id: 'cod' as const, label: 'Cash on Delivery' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentOption(opt.id)}
                    className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                      paymentOption === opt.id
                        ? 'border-[#9E782E] bg-[#F2EDE3] text-[#141416]'
                        : 'border-[#141416]/12 bg-white text-[#141416]/70 hover:border-[#141416]/30'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {paymentOption === 'card' && (
                <div className="rounded-xl border border-[#141416]/10 bg-[#FAF8F4] p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#141416]/70">
                    <CreditCard className="h-4 w-4 text-[#9E782E]" />
                    <span>
                      Enter any 4 test digits for simulation. Real card numbers are neither needed nor processed.
                    </span>
                  </div>
                  <div className="max-w-xs">
                    <label htmlFor="demo-digits" className="block text-xs font-semibold mb-1">
                      Demo Card Suffix (4 digits)
                    </label>
                    <input
                      id="demo-digits"
                      type="text"
                      maxLength={4}
                      value={cardLastFour}
                      onChange={(e) => setCardLastFour(e.target.value.replace(/\D/g, ''))}
                      className="w-full rounded-lg border border-[#141416]/15 bg-white px-3.5 py-2 font-mono text-sm focus:border-[#9E782E] focus:outline-none"
                    />
                    {errors.cardLastFour && (
                      <p className="text-xs text-[#8E2A2A] mt-1">{errors.cardLastFour}</p>
                    )}
                  </div>
                </div>
              )}

              {paymentOption === 'cod' && (
                <p className="text-xs text-[#141416]/70 rounded-xl bg-[#FAF8F4] p-4 border border-[#141416]/10">
                  Our white-glove courier will verify order code and total (${cartTotals.total.toFixed(2)}) upon doorstep handoff.
                </p>
              )}
            </div>
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-5 rounded-2xl border border-[#141416]/10 bg-white p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-semibold">Order Review</h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1 divide-y divide-[#141416]/8">
              {cart.map((item) => {
                const prod = products.find((p) => p.id === item.productId);
                if (!prod) return null;
                const price = prod.price + (item.selectedCustomization?.priceDelta ?? 0);
                return (
                  <div key={item.cartKey} className="pt-3 first:pt-0 flex justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium truncate">
                        {item.quantity} × {prod.name}
                      </p>
                      {item.selectedCustomization && (
                        <p className="text-xs text-[#141416]/55 truncate">
                          {item.selectedCustomization.label}
                        </p>
                      )}
                    </div>
                    <span className="font-mono tabular-nums shrink-0">
                      ${(price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 pt-4 border-t border-[#141416]/10 text-sm">
              <div className="flex justify-between text-[#141416]/70">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${cartTotals.subtotal.toFixed(2)}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-[#1F6E4A]">
                  <span>Privilege ({appliedCoupon?.code})</span>
                  <span className="font-mono tabular-nums">-${cartTotals.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#141416]/70">
                <span>White-Glove Delivery</span>
                <span className="font-mono tabular-nums">
                  {cartTotals.deliveryFee === 0 ? 'Complimentary' : `$${cartTotals.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#141416]/70">
                <span>Tax (8.5%)</span>
                <span className="font-mono tabular-nums">${cartTotals.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-3 border-t border-[#141416]/10">
                <span>Total Due (Simulated)</span>
                <span className="font-mono tabular-nums">${cartTotals.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#141416] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Simulating Order Confirmation...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Place Demo Order · ${cartTotals.total.toFixed(2)}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
