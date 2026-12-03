import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Clock, Flame, Heart, Minus, Plus, Star, Wine } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { ProductCustomization } from '../types';

export const ProductDetailsPage: React.FC = () => {
  const {
    products,
    selectedProductId,
    navigate,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  const product = products.find((p) => p.id === selectedProductId) ?? products[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedCustom, setSelectedCustom] = useState<ProductCustomization>(
    product.customizations[0]
  );
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setSelectedCustom(product.customizations[0]);
  }, [product.id]);

  const isSaved = wishlist.includes(product.id);
  const unitPrice = product.price + (selectedCustom?.priceDelta ?? 0);
  const relatedDishes = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    if (!product.available) return;
    addToCart(product, quantity, selectedCustom);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('menu', { category: product.category })}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/65 hover:text-[#9E782E] transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {product.category}
        </button>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Visual Column */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#141416]/10 bg-[#131317]">
              <ProductVisual
                name={product.name}
                category={product.category}
                imageUrl={product.imageUrl}
                illustrationStyle={product.illustrationStyle}
                priority
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl border border-[#141416]/10 bg-white p-3.5">
                <div className="flex items-center gap-1.5 text-[#9E782E] font-medium">
                  <Clock className="h-3.5 w-3.5" />
                  Preparation
                </div>
                <p className="mt-1 font-semibold text-[#141416]">{product.prepTime}</p>
              </div>
              <div className="rounded-xl border border-[#141416]/10 bg-white p-3.5">
                <div className="flex items-center gap-1.5 text-[#9E782E] font-medium">
                  <Flame className="h-3.5 w-3.5" />
                  Energy
                </div>
                <p className="mt-1 font-semibold text-[#141416] tabular-nums">
                  {product.calories} kcal
                </p>
              </div>
              <div className="rounded-xl border border-[#141416]/10 bg-white p-3.5">
                <div className="flex items-center gap-1.5 text-[#9E782E] font-medium">
                  <Star className="h-3.5 w-3.5" />
                  Sample Rating
                </div>
                <p className="mt-1 font-semibold text-[#141416] tabular-nums">
                  {product.rating.toFixed(1)} ({product.reviewCount})
                </p>
              </div>
            </div>
          </div>

          {/* Right Purchase Details Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 pb-6 border-b border-[#141416]/10">
              <div className="flex items-center gap-2 text-xs">
                <span className="uppercase tracking-[0.16em] font-semibold text-[#9E782E]">
                  {product.category}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${
                    product.dietary === 'Veg' ? 'text-[#1F6E4A]' : 'text-[#8E2A2A]'
                  }`}
                >
                  {product.dietary === 'Veg' ? 'Vegetarian' : 'Non-Vegetarian'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#141416]/60">
                  {product.available ? 'Available Tonight' : 'Sold Out'}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-semibold tabular-nums">
                  ${unitPrice.toFixed(2)}
                </span>
                <span className="text-xs text-[#141416]/55">USD · Prepared to Order</span>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#141416]/75 pt-1">
                {product.longDescription}
              </p>
            </div>

            {/* Chef Preparation Options */}
            <div className="space-y-3">
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#141416]/70">
                Kitchen Preparation & Upgrades
              </h2>
              <div className="space-y-2.5">
                {product.customizations.map((opt) => {
                  const active = selectedCustom?.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedCustom(opt)}
                      className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        active
                          ? 'border-[#9E782E] bg-[#F2EDE3] font-medium'
                          : 'border-[#141416]/12 bg-white hover:border-[#141416]/30'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-mono text-xs tabular-nums text-[#9E782E]">
                        {opt.priceDelta > 0 ? `+$${opt.priceDelta.toFixed(2)}` : 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Buy Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center rounded-lg border border-[#141416]/15 bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 h-full text-[#141416]/70 hover:text-[#141416]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 h-full text-[#141416]/70 hover:text-[#141416]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.available}
                onClick={handleAdd}
                className={`flex-1 min-w-[200px] h-12 inline-flex items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold transition-colors ${
                  !product.available
                    ? 'cursor-not-allowed bg-neutral-300 text-neutral-600'
                    : justAdded
                      ? 'bg-[#1F6E4A] text-white'
                      : 'bg-[#141416] text-[#FAF8F4] hover:bg-[#9E782E]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  <>Add to Bag · ${(unitPrice * quantity).toFixed(2)}</>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`h-12 w-12 inline-flex items-center justify-center rounded-lg border transition-colors ${
                  isSaved
                    ? 'border-[#C59B49] bg-[#F2EDE3] text-[#9E782E]'
                    : 'border-[#141416]/15 bg-white text-[#141416] hover:border-[#C59B49]'
                }`}
              >
                <Heart className={`h-5 w-5 ${isSaved ? 'fill-[#C59B49]' : ''}`} />
              </button>
            </div>

            {/* Provenance, Ingredients, Pairing */}
            <div className="space-y-5 pt-6 border-t border-[#141416]/10">
              <div className="rounded-xl border border-[#141416]/10 bg-white p-4 flex items-start gap-3">
                <Wine className="h-5 w-5 text-[#9E782E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9E782E]">
                    Sommelier & Elixir Pairing
                  </p>
                  <p className="text-sm text-[#141416]/80 mt-0.5">{product.pairingNote}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/60 mb-2">
                    Key Ingredients
                  </h3>
                  <ul className="space-y-1 text-[#141416]/80">
                    {product.ingredients.map((ing) => (
                      <li key={ing}>· {ing}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/60 mb-2">
                    Allergen Transparency
                  </h3>
                  <p className="text-[#141416]/80">
                    {product.allergens.length > 0
                      ? product.allergens.join(' · ')
                      : 'No major common allergens listed.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Dishes */}
        {relatedDishes.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#141416]/10">
            <h2 className="font-serif text-3xl font-semibold mb-8">
              More from {product.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedDishes.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
