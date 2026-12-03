import React, { useState } from 'react';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { RoutePath } from '../types';

export const Navbar: React.FC = () => {
  const { route, navigate, cartItemCount, setIsCartDrawerOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; path: RoutePath }[] = [
    { label: 'Menu', path: 'menu' },
    { label: 'About', path: 'about' },
    { label: 'Contact', path: 'contact' },
    { label: 'Account', path: 'account' },
    { label: 'Admin', path: 'admin' },
  ];

  const handleNav = (path: RoutePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  const isDarkHero = route === 'home';

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md ${
        isDarkHero
          ? 'bg-[#0D0D0F]/90 border-white/10 text-[#FAF8F4]'
          : 'bg-[#FAF8F4]/92 border-[#141416]/10 text-[#141416]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C59B49]"
        >
          GOURMET HOUSE
        </button>

        {/* Zone 2: 5 Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C59B49] ${
                  active
                    ? isDarkHero
                      ? 'text-[#DFC07C]'
                      : 'text-[#9E782E]'
                    : isDarkHero
                      ? 'text-[#FAF8F4]/80 hover:text-[#FAF8F4]'
                      : 'text-[#141416]/75 hover:text-[#141416]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                      isDarkHero ? 'bg-[#DFC07C]' : 'bg-[#9E782E]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Open order bag with ${cartItemCount} items`}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C59B49] ${
              isDarkHero
                ? 'bg-[#C59B49] text-[#0D0D0F] hover:bg-[#DFC07C]'
                : 'bg-[#141416] text-[#FAF8F4] hover:bg-[#2A2A30]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartItemCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              isDarkHero
                ? 'border-white/15 text-[#FAF8F4] hover:bg-white/10'
                : 'border-[#141416]/15 text-[#141416] hover:bg-[#141416]/5'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-4 py-4 ${
            isDarkHero
              ? 'bg-[#0D0D0F] border-white/10 text-[#FAF8F4]'
              : 'bg-[#FAF8F4] border-[#141416]/10 text-[#141416]'
          }`}
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-[#C59B49]/15"
            >
              Home
            </button>
            {navItems.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className="w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-[#C59B49]/15"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
