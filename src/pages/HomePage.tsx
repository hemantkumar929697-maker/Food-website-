import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { CATEGORY_LIST, HERO_IMAGE_URL } from '../data/catalog';
import { SAMPLE_TASTING_NOTES } from '../data/demoData';

export const HomePage: React.FC = () => {
  const { products, navigate, showToast, applyCouponCode, subscribeNewsletter, newsletterSubscribedEmail } =
    useStore();
  const [showcaseTab, setShowcaseTab] = useState<'featured' | 'bestsellers'>('featured');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [newsletterInput, setNewsletterInput] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  const displayedDishes =
    showcaseTab === 'featured'
      ? products.filter((p) => p.featured).slice(0, 6)
      : products.filter((p) => p.bestSeller).slice(0, 6);

  const handleCopyOffer = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    const res = applyCouponCode(code);
    setCopiedCode(code);
    showToast(res.ok ? res.message : `Privilege code ${code} copied for checkout.`);
    window.setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleHomeNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterInput.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError('Please provide a valid email address.');
      return;
    }
    setNewsletterError('');
    subscribeNewsletter(trimmed);
    setNewsletterInput('');
  };

  return (
    <div className="bg-[#FAF8F4] text-[#141416]">
      {/* 1. Full-Screen Luxury Hero */}
      <section className="relative min-h-[88vh] flex items-end bg-[#0D0D0F] text-[#FAF8F4] overflow-hidden">
        <img
          src={HERO_IMAGE_URL}
          alt="Gourmet House fine dining table spread featuring A5 Wagyu burger, black truffle sourdough pizza, and saffron makhani"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/60 to-[#0D0D0F]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/85 via-[#0D0D0F]/35 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 pt-28 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-6"
          >
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#DFC07C]">
              Madison Avenue Flagship · Private Culinary Delivery
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#FAF8F4]">
              Experience Food Beyond Imagination.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#FAF8F4]/80 max-w-xl">
              Dry-aged A5 Wagyu, 72-hour oak-fired sourdough, hand-cut saffron pasta, and
              royal smoked Indian cuisine—prepared to order and delivered with white-glove precision.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('menu', { category: 'All' })}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C59B49] px-7 py-3.5 text-sm font-semibold text-[#0D0D0F] hover:bg-[#DFC07C] transition-colors whitespace-nowrap"
              >
                Explore the Menu
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-medium text-[#FAF8F4] backdrop-blur-sm hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Our Culinary Story
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Popular Food Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-[#141416]/8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              Six Culinary Disciplines
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              Curated Categories
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('menu', { category: 'All' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141416] hover:text-[#9E782E] transition-colors self-start sm:self-auto"
          >
            View all 24 dishes
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORY_LIST.map((cat, idx) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => navigate('menu', { category: cat.name })}
              className="group flex flex-col justify-between text-left rounded-xl border border-[#141416]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C59B49] hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#9E782E] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold mt-1 group-hover:text-[#9E782E] transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <ArrowRight className="h-4 w-4 text-[#141416]/35 group-hover:text-[#9E782E] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="mt-4 pt-4 border-t border-[#141416]/8 flex items-center justify-between gap-2 text-xs text-[#141416]/65">
                <span className="truncate">{cat.subtitle}</span>
                <span className="font-medium text-[#141416]/80 shrink-0">{cat.accentNote}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Dishes & Best-Selling Meals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              Chef’s Tasting Selection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              {showcaseTab === 'featured' ? 'Signature Featured Dishes' : 'Best-Selling Creations'}
            </h2>
          </div>

          <div className="inline-flex rounded-lg border border-[#141416]/12 bg-[#F2EDE3] p-1 self-start">
            <button
              type="button"
              onClick={() => setShowcaseTab('featured')}
              className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                showcaseTab === 'featured'
                  ? 'bg-[#141416] text-[#FAF8F4] shadow-xs'
                  : 'text-[#141416]/70 hover:text-[#141416]'
              }`}
            >
              Featured Dishes
            </button>
            <button
              type="button"
              onClick={() => setShowcaseTab('bestsellers')}
              className={`rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                showcaseTab === 'bestsellers'
                  ? 'bg-[#141416] text-[#FAF8F4] shadow-xs'
                  : 'text-[#141416]/70 hover:text-[#141416]'
              }`}
            >
              Best-Selling Meals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayedDishes.map((dish) => (
            <ProductCard key={dish.id} product={dish} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigate('menu', { category: 'All' })}
            className="inline-flex items-center gap-2 rounded-lg border border-[#141416]/20 bg-white px-7 py-3 text-sm font-semibold hover:border-[#C59B49] hover:text-[#9E782E] transition-colors"
          >
            Browse Complete 24-Dish Menu
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 4. Special Offers & Privilege Band */}
      <section className="bg-[#0D0D0F] text-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07C]">
                Seasonal Privileges
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Private Tasting Offers for Home Dining
              </h2>
              <p className="text-sm sm:text-base text-[#FAF8F4]/70 leading-relaxed max-w-xl">
                Enjoy complimentary white-glove thermal delivery on every order above $100, or
                apply a seasonal privilege code directly to your bag.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  code: 'GOURMET15',
                  title: '15% Off Evening Orders',
                  detail: 'Valid on selections of $60 or more.',
                },
                {
                  code: 'CHEFGOLD',
                  title: '20% Tasting Privilege',
                  detail: 'Valid on multi-course orders $120+.',
                },
              ].map((offer) => (
                <div
                  key={offer.code}
                  className="rounded-xl border border-white/12 bg-[#17171B] p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-xs tracking-widest text-[#DFC07C]">
                      CODE: {offer.code}
                    </p>
                    <h3 className="font-serif text-xl font-semibold mt-1.5">{offer.title}</h3>
                    <p className="text-xs text-[#FAF8F4]/65 mt-1">{offer.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyOffer(offer.code)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#C59B49]/50 bg-[#C59B49]/15 px-4 py-2 text-xs font-semibold text-[#DFC07C] hover:bg-[#C59B49] hover:text-[#0D0D0F] transition-colors"
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Applied to Bag
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Apply {offer.code}
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Sample Guest Tasting Notes & Newsletter */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
                Fictional Demo Showcase · Sample Guest Feedback
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
                Sample Tasting Notes
              </h2>
            </div>
            <span className="text-xs text-[#141416]/55">
              Illustrative sample entries for demonstration
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TASTING_NOTES.map((note) => (
              <div
                key={note.id}
                className="rounded-xl border border-[#141416]/10 bg-white p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#141416]/60">
                    <span className="font-medium text-[#9E782E]">{note.dishName}</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-[#C59B49] text-[#C59B49]" />
                      {note.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#141416]/80">
                    “{note.comment}”
                  </p>
                </div>
                <div className="pt-4 border-t border-[#141416]/8 text-xs text-[#141416]/55 flex items-center justify-between gap-2">
                  <span className="font-medium text-[#141416]/75 truncate">{note.guestLabel}</span>
                  <span className="shrink-0">{note.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Invitation Card */}
        <div className="rounded-2xl border border-[#141416]/10 bg-[#F2EDE3] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              Private Culinary Dispatch
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              First Access to Truffle Harvests & Chef Collaborations
            </h2>
            <p className="text-sm text-[#141416]/70">
              Receive monthly tasting notes and seasonal menu previews directly from Chef Laurent Moreau.
            </p>
          </div>

          {newsletterSubscribedEmail ? (
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#141416] px-5 py-3 text-sm font-medium text-[#DFC07C]">
              <Check className="h-4 w-4" />
              <span>Subscribed ({newsletterSubscribedEmail})</span>
            </div>
          ) : (
            <form onSubmit={handleHomeNewsletter} noValidate className="w-full lg:w-auto flex-1 max-w-md space-y-1.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="home-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter"
                  type="email"
                  value={newsletterInput}
                  onChange={(e) => setNewsletterInput(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 rounded-lg border border-[#141416]/15 bg-white px-4 py-3 text-sm focus:border-[#9E782E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </div>
              {newsletterError && <p className="text-xs text-[#8E2A2A]">{newsletterError}</p>}
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
