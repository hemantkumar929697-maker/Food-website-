import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartTotals,
    navigate,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Order Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F4] text-[#141416] shadow-2xl border-l border-[#141416]/10"
      >
        <div className="flex items-center justify-between border-b border-[#141416]/10 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Your Order Bag</h2>
            <p className="text-xs text-[#141416]/60 mt-0.5">
              {cartTotals.subtotal >= cartTotals.freeDeliveryThreshold
                ? 'Complimentary white-glove delivery unlocked'
                : `Add $${(cartTotals.freeDeliveryThreshold - cartTotals.subtotal).toFixed(2)} more for complimentary delivery`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close order bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#141416]/10 hover:bg-[#141416]/5 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EDE3] text-[#9E782E]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold">Your bag is empty</p>
                <p className="text-sm text-[#141416]/60 mt-1 max-w-xs">
                  Explore our dry-aged Wagyu burgers, wood-fired sourdough pizzas, and handmade saffron pasta.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="rounded-lg bg-[#141416] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#2A2A30] transition-colors"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const unitPrice = product.price + (item.selectedCustomization?.priceDelta ?? 0);

              return (
                <div
                  key={item.cartKey}
                  className="flex gap-4 pb-5 border-b border-[#141416]/8 last:border-b-0"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg">
                    <ProductVisual
                      name={product.name}
                      category={product.category}
                      imageUrl={product.imageUrl}
                      illustrationStyle={product.illustrationStyle}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => navigate('product', { productId: product.id })}
                          className="text-sm font-semibold text-left hover:text-[#9E782E] transition-colors line-clamp-1"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.cartKey)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#141416]/40 hover:text-[#8E2A2A] transition-colors shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {item.selectedCustomization && (
                        <p className="text-xs text-[#141416]/55 mt-0.5 truncate">
                          {item.selectedCustomization.label}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-lg border border-[#141416]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-[#141416]/70 hover:text-[#141416]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.cartKey, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-[#141416]/70 hover:text-[#141416]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums">
                        ${(unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="border-t border-[#141416]/10 bg-white px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#141416]/70">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${cartTotals.subtotal.toFixed(2)}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-[#1F6E4A]">
                  <span>Privilege Discount</span>
                  <span className="font-mono tabular-nums">-${cartTotals.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-[#141416]/10">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">${cartTotals.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('cart')}
                className="rounded-lg border border-[#141416]/20 px-4 py-2.5 text-sm font-medium hover:bg-[#F2EDE3] transition-colors"
              >
                View Full Bag
              </button>
              <button
                type="button"
                onClick={() => navigate('checkout')}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#141416] px-4 py-2.5 text-sm font-medium text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
              >
                Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
