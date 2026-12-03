import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CATEGORY_LIST } from '../data/catalog';
import { CategoryName, DietaryType } from '../types';

export const MenuPage: React.FC = () => {
  const { products, menuCategoryFilter, setMenuCategoryFilter } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | DietaryType>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories: ('All' | CategoryName)[] = ['All', ...CATEGORY_LIST.map((c) => c.name)];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = menuCategoryFilter === 'All' || p.category === menuCategoryFilter;
      const matchDiet = dietaryFilter === 'All' || p.dietary === dietaryFilter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q));
      return matchCat && matchDiet && matchQuery;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      case 'featured':
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [products, menuCategoryFilter, dietaryFilter, searchQuery, sortBy]);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#0D0D0F] text-[#FAF8F4] py-14 sm:py-18 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07C]">
            Culinary Catalog · Sample Pricing & Ratings
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-2">
            The Gourmet House Menu
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F4]/70 mt-3 max-w-2xl">
            Twenty-four chef-crafted creations across six kitchens. Customize preparations, save
            favorites to your cellar, and schedule white-glove thermal delivery.
          </p>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 border-b border-[#141416]/10">
        <div className="flex flex-col gap-5">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = menuCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMenuCategoryFilter(cat)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    active
                      ? 'bg-[#141416] text-[#FAF8F4]'
                      : 'bg-white border border-[#141416]/12 text-[#141416]/75 hover:border-[#C59B49] hover:text-[#141416]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search, Dietary & Sort Controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#141416]/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search truffle, wagyu, saffron, burrata..."
                aria-label="Search menu dishes"
                className="w-full rounded-lg border border-[#141416]/15 bg-white pl-10 pr-9 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#141416]/45 hover:text-[#141416]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Dietary Filter */}
              <div className="inline-flex rounded-lg border border-[#141416]/12 bg-[#F2EDE3] p-1">
                {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietaryFilter(diet)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      dietaryFilter === diet
                        ? 'bg-white text-[#141416] shadow-xs'
                        : 'text-[#141416]/65 hover:text-[#141416]'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>

              {/* Sort Selector */}
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#141416]/15 bg-white px-3 py-2">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#141416]/55" />
                <label htmlFor="menu-sort" className="sr-only">
                  Sort menu
                </label>
                <select
                  id="menu-sort"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating')
                  }
                  className="bg-transparent text-xs font-medium text-[#141416] focus:outline-none"
                >
                  <option value="featured">Curated Order</option>
                  <option value="rating">Highest Rated (Sample)</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6 flex items-center justify-between text-xs text-[#141416]/60">
          <span className="tabular-nums">
            Showing {filteredProducts.length} of {products.length} creations
          </span>
          {(menuCategoryFilter !== 'All' || dietaryFilter !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setMenuCategoryFilter('All');
                setDietaryFilter('All');
                setSearchQuery('');
              }}
              className="font-medium text-[#9E782E] hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#141416]/10 bg-white py-16 px-6 text-center space-y-3">
            <p className="font-serif text-2xl font-semibold">No dishes match your selection</p>
            <p className="text-sm text-[#141416]/65 max-w-md mx-auto">
              Adjust your dietary preference or search terms to explore our full kitchen repertoire.
            </p>
            <button
              type="button"
              onClick={() => {
                setMenuCategoryFilter('All');
                setDietaryFilter('All');
                setSearchQuery('');
              }}
              className="mt-2 rounded-lg bg-[#141416] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4]"
            >
              View All Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
