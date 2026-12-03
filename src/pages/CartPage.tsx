import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const {
    cart,
    products,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    cartTotals,
    navigate,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponInput);
    setCouponFeedback({ ok: res.ok, msg: res.message });
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
            Online Ordering
          </p>
          <h1 className="font-serif text-4xl font-semibold mt-1.5">Your Culinary Bag</h1>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-2xl border border-[#141416]/10 bg-white py-20 px-6 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F2EDE3] text-[#9E782E]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold">Your order bag is currently empty</h2>
            <p className="text-sm text-[#141416]/65 max-w-md mx-auto">
              Select dishes from our 24-item tasting menu to begin your private dining order.
            </p>
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 rounded-2xl border border-[#141416]/10 bg-white divide-y divide-[#141416]/8">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                const unitPrice = product.price + (item.selectedCustomization?.priceDelta ?? 0);

                return (
                  <div
                    key={item.cartKey}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                  >
                    <div className="flex gap-4 items-center min-w-0 flex-1">
                      <div
                        onClick={() => navigate('product', { productId: product.id })}
                        className="h-24 w-28 shrink-0 overflow-hidden rounded-xl cursor-pointer"
                      >
                        <ProductVisual
                          name={product.name}
                          category={product.category}
                          imageUrl={product.imageUrl}
                          illustrationStyle={product.illustrationStyle}
                        />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className="text-xs uppercase tracking-[0.12em] text-[#9E782E] font-medium">
                          {product.category} · {product.dietary}
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="font-serif text-xl font-semibold text-left hover:text-[#9E782E] transition-colors block truncate"
                        >
                          {product.name}
                        </button>
                        {item.selectedCustomization && (
                          <p className="text-xs text-[#141416]/60">
                            Preparation: {item.selectedCustomization.label}
                          </p>
                        )}
                        <p className="font-mono text-xs text-[#141416]/60 tabular-nums">
                          ${unitPrice.toFixed(2)} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto">
                      <div className="inline-flex items-center rounded-lg border border-[#141416]/15 bg-[#FAF8F4]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-3 py-2 text-[#141416]/75 hover:text-[#141416]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-3 py-2 text-[#141416]/75 hover:text-[#141416]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-base font-semibold tabular-nums w-20 text-right">
                        ${(unitPrice * item.quantity).toFixed(2)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#141416]/40 hover:text-[#8E2A2A] transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary & Coupons */}
            <div className="lg:col-span-4 rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-6 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl font-semibold">Order Summary</h2>

              {/* Privilege Code Form */}
              <div className="space-y-2.5">
                <label
                  htmlFor="cart-coupon"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/65"
                >
                  Privilege Code
                </label>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between rounded-lg border border-[#1F6E4A]/30 bg-[#1F6E4A]/8 px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2 text-[#1F6E4A] font-semibold">
                      <Tag className="h-3.5 w-3.5" />
                      <span>
                        {appliedCoupon.code} ({appliedCoupon.description})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponFeedback(null);
                      }}
                      aria-label="Remove coupon"
                      className="text-[#141416]/60 hover:text-[#141416]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      id="cart-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="GOURMET15, WELCOME10"
                      className="flex-1 rounded-lg border border-[#141416]/15 px-3 py-2 text-sm uppercase placeholder:normal-case focus:border-[#9E782E] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#F2EDE3] px-4 py-2 text-xs font-semibold text-[#141416] hover:bg-[#C59B49]/30 transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.ok ? 'text-[#1F6E4A]' : 'text-[#8E2A2A]'
                    }`}
                  >
                    {couponFeedback.msg}
                  </p>
                )}
                <p className="text-[11px] text-[#141416]/50">
                  Demo codes: GOURMET15 (15% off $60+), WELCOME10 ($10 off $40+), CHEFGOLD (20% off $120+)
                </p>
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-4 border-t border-[#141416]/10 text-sm">
                <div className="flex justify-between text-[#141416]/75">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">${cartTotals.subtotal.toFixed(2)}</span>
                </div>
                {cartTotals.discount > 0 && (
                  <div className="flex justify-between text-[#1F6E4A]">
                    <span>Privilege Discount</span>
                    <span className="font-mono tabular-nums">-${cartTotals.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#141416]/75">
                  <span>White-Glove Delivery</span>
                  <span className="font-mono tabular-nums">
                    {cartTotals.deliveryFee === 0 ? 'Complimentary' : `$${cartTotals.deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#141416]/75">
                  <span>Estimated Tax (8.5%)</span>
                  <span className="font-mono tabular-nums">${cartTotals.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold pt-3 border-t border-[#141416]/10">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">${cartTotals.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#141416] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
