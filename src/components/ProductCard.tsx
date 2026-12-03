import React, { useState } from 'react';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  darkSurface?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, darkSurface = false }) => {
  const { addToCart, wishlist, toggleWishlist, navigate } = useStore();
  const [adding, setAdding] = useState(false);
  const isSaved = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.available || adding) return;
    setAdding(true);
    addToCart(product, 1, product.customizations[0]);
    window.setTimeout(() => setAdding(false), 550);
  };

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${
        darkSurface
          ? 'bg-[#17171B] border-white/10 text-[#FAF8F4] hover:border-[#C59B49]/45'
          : 'bg-white border-[#141416]/10 text-[#141416] hover:shadow-lg hover:border-[#C59B49]/50'
      }`}
    >
      <div>
        {/* 4:3 Visual Frame */}
        <div
          onClick={() => navigate('product', { productId: product.id })}
          className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden"
        >
          <ProductVisual
            name={product.name}
            category={product.category}
            imageUrl={product.imageUrl}
            illustrationStyle={product.illustrationStyle}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0D0D0F]/70 text-[#FAF8F4] backdrop-blur-sm transition-colors hover:bg-[#0D0D0F]"
          >
            <Heart
              className={`h-4 w-4 ${isSaved ? 'fill-[#DFC07C] text-[#DFC07C]' : 'text-[#FAF8F4]'}`}
            />
          </button>
        </div>

        {/* Clean Unboxed Metadata & Content */}
        <div className="p-5 space-y-2.5">
          <div
            className={`flex items-center justify-between gap-2 text-xs ${
              darkSurface ? 'text-[#FAF8F4]/65' : 'text-[#141416]/60'
            }`}
          >
            <div className="flex items-center gap-1.5 truncate">
              <span className="uppercase tracking-[0.1em] font-medium">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-semibold ${
                  product.dietary === 'Veg'
                    ? darkSurface
                      ? 'text-[#6EE7B7]'
                      : 'text-[#1F6E4A]'
                    : darkSurface
                      ? 'text-[#FCA5A5]'
                      : 'text-[#8E2A2A]'
                }`}
              >
                {product.dietary}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#C59B49] text-[#C59B49]" aria-hidden="true" />
              <span className="font-medium">{product.rating.toFixed(1)}</span>
              <span className="opacity-60">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-semibold leading-snug">
            <button
              type="button"
              onClick={() => navigate('product', { productId: product.id })}
              className="text-left hover:text-[#C59B49] transition-colors"
            >
              {product.name}
            </button>
          </h3>

          <p
            className={`text-sm leading-relaxed line-clamp-2 ${
              darkSurface ? 'text-[#FAF8F4]/70' : 'text-[#141416]/65'
            }`}
          >
            {product.description}
          </p>
        </div>
      </div>

      {/* Aligned Price & Add CTA Footer */}
      <div
        className={`flex items-center justify-between gap-3 px-5 pb-5 pt-3 border-t ${
          darkSurface ? 'border-white/8' : 'border-[#141416]/8'
        }`}
      >
        <div>
          <span className="font-mono text-lg font-medium tabular-nums">
            ${product.price.toFixed(2)}
          </span>
          {!product.available && (
            <span className="ml-2 text-xs font-medium text-[#8E2A2A]">Sold Out</span>
          )}
        </div>

        <button
          type="button"
          disabled={!product.available}
          onClick={handleQuickAdd}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
            !product.available
              ? 'cursor-not-allowed opacity-40 bg-neutral-500/20'
              : adding
                ? 'bg-[#1F6E4A] text-white'
                : darkSurface
                  ? 'bg-[#C59B49] text-[#0D0D0F] hover:bg-[#DFC07C]'
                  : 'bg-[#141416] text-[#FAF8F4] hover:bg-[#9E782E]'
          }`}
        >
          {adding ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
};
