import React from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, Receipt } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrderConfirmationPage: React.FC = () => {
  const { orders, selectedOrderId, navigate } = useStore();
  const order = orders.find((o) => o.id === selectedOrderId) ?? orders[0];

  if (!order) {
    return (
      <div className="bg-[#FAF8F4] min-h-[70vh] flex flex-col items-center justify-center p-6">
        <h1 className="font-serif text-3xl font-semibold">Order Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="mt-4 rounded-lg bg-[#141416] px-6 py-2.5 text-sm font-medium text-[#FAF8F4]"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#141416]/10 bg-white p-8 sm:p-10 space-y-8 shadow-sm">
          {/* Header */}
          <div className="text-center space-y-3 pb-8 border-b border-[#141416]/10">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1F6E4A]/10 text-[#1F6E4A]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#9E782E]">
              Simulated Order Confirmed · {order.id}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
              Thank You, {order.customerName}
            </h1>
            <p className="text-sm text-[#141416]/70 max-w-lg mx-auto">
              Our kitchen brigade has received your selection. Note that this is a simulated demo
              order; no financial charge was processed.
            </p>
          </div>

          {/* Logistics Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-[#FAF8F4] p-4 border border-[#141416]/8 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9E782E]">
                <Clock className="h-3.5 w-3.5" />
                Delivery Window
              </div>
              <p className="font-medium">{order.deliveryWindow}</p>
            </div>
            <div className="rounded-xl bg-[#FAF8F4] p-4 border border-[#141416]/8 space-y-1 sm:col-span-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9E782E]">
                <MapPin className="h-3.5 w-3.5" />
                Destination
              </div>
              <p className="font-medium">{order.deliveryAddress}</p>
            </div>
          </div>

          {/* Itemized Receipt */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141416]/65">
              <Receipt className="h-4 w-4 text-[#9E782E]" />
              <span>Itemized Receipt · {order.paymentMethod}</span>
            </div>

            <div className="divide-y divide-[#141416]/8 border-y border-[#141416]/10">
              {order.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="py-3.5 flex justify-between gap-4 text-sm">
                  <div>
                    <p className="font-medium">
                      {item.quantity} × {item.name}
                    </p>
                    {item.customizationLabel && (
                      <p className="text-xs text-[#141416]/55">{item.customizationLabel}</p>
                    )}
                  </div>
                  <span className="font-mono tabular-nums">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 text-sm pt-1">
              <div className="flex justify-between text-[#141416]/70">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#1F6E4A]">
                  <span>Discount ({order.couponCode})</span>
                  <span className="font-mono tabular-nums">-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#141416]/70">
                <span>Delivery</span>
                <span className="font-mono tabular-nums">
                  {order.deliveryFee === 0 ? 'Complimentary' : `$${order.deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[#141416]/70">
                <span>Tax</span>
                <span className="font-mono tabular-nums">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-[#141416]/10">
                <span>Total (Simulated)</span>
                <span className="font-mono tabular-nums">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('account')}
              className="rounded-lg border border-[#141416]/20 px-6 py-3 text-sm font-semibold hover:bg-[#F2EDE3] transition-colors"
            >
              View Order History
            </button>
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
            >
              Continue Exploring
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
