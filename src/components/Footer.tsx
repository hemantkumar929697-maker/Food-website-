import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, newsletterSubscribedEmail, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-[#0D0D0F] text-[#FAF8F4] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-serif text-2xl font-semibold tracking-[0.14em] uppercase text-[#FAF8F4]"
            >
              GOURMET HOUSE
            </button>
            <p className="text-sm leading-relaxed text-[#FAF8F4]/70 max-w-sm">
              A contemporary culinary house uniting dry-aged gastronomy, 72-hour oak-fired
              sourdough, handmade saffron pasta, and royal Indian spice craft.
            </p>
            <p className="text-xs text-[#DFC07C]/80 pt-1">
              740 Madison Avenue, New York · Concierge +1 (212) 555-0180
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC07C]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF8F4]/75">
                <li>
                  <button type="button" onClick={() => navigate('menu', { category: 'All' })} className="hover:text-[#FAF8F4] transition-colors">
                    Full Menu
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('about')} className="hover:text-[#FAF8F4] transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('cart')} className="hover:text-[#FAF8F4] transition-colors">
                    Order Bag
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('account')} className="hover:text-[#FAF8F4] transition-colors">
                    My Account
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('admin')} className="hover:text-[#FAF8F4] transition-colors">
                    Admin Console
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC07C]">
                Client Care
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FAF8F4]/75">
                <li>
                  <button type="button" onClick={() => navigate('contact')} className="hover:text-[#FAF8F4] transition-colors">
                    Contact Concierge
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('faq')} className="hover:text-[#FAF8F4] transition-colors">
                    FAQ
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('privacy')} className="hover:text-[#FAF8F4] transition-colors">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('terms')} className="hover:text-[#FAF8F4] transition-colors">
                    Terms & Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC07C]">
              The Private Dispatch
            </h3>
            <p className="text-sm text-[#FAF8F4]/70 leading-relaxed">
              Receive seasonal tasting menu releases, truffle harvest alerts, and private table invitations.
            </p>
            {newsletterSubscribedEmail ? (
              <div className="flex items-center gap-2.5 rounded-lg border border-[#C59B49]/40 bg-[#C59B49]/10 px-4 py-3 text-sm text-[#DFC07C]">
                <Check className="h-4 w-4 shrink-0" />
                <span>Subscribed with {newsletterSubscribedEmail}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C59B49] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C59B49] px-4 py-2.5 text-sm font-medium text-[#0D0D0F] hover:bg-[#DFC07C] transition-colors whitespace-nowrap shrink-0"
                  >
                    Join
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="text-xs text-[#E57373]">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F4]/55">
          <p>© {new Date().getFullYear()} GOURMET HOUSE. Fictional Culinary Brand Showcase.</p>
          <p>Demo Experience · Sample catalog ratings, customer profiles, and simulated checkout.</p>
        </div>
      </div>
    </footer>
  );
};
