import React from 'react';
import { ArrowRight, Award, Flame, Leaf, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE_URL } from '../data/catalog';
import { CHEFS } from '../data/demoData';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="bg-[#FAF8F4] text-[#141416]">
      {/* Dark Hero Story Banner */}
      <section className="relative bg-[#0D0D0F] text-[#FAF8F4] py-20 sm:py-28 overflow-hidden">
        <img
          src={HERO_IMAGE_URL}
          alt="Gourmet House culinary spread"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC07C]">
              Our House & Provenance
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
              Where Architectural Precision Meets Hearth & Spice.
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F4]/75 leading-relaxed">
              Founded as a fictional culinary studio on Madison Avenue, GOURMET HOUSE exists to
              bring Michelin-disciplined technique—from 45-day dry-aged Wagyu to Dum Pukht royal
              Indian cooking—directly to the modern dining table.
            </p>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Single-Estate Sourcing',
              body: 'A5 Miyazaki Wagyu, DOP San Marzano tomatoes, Pugliese burrata, and Pampore Kashmiri saffron.',
            },
            {
              icon: Flame,
              title: 'Binchotan & White Oak',
              body: 'Every cut and 72-hour fermented sourdough pie is kissed by live charcoal or 900°F oak embers.',
            },
            {
              icon: Leaf,
              title: 'Uncompromising Purity',
              body: 'Zero synthetic preservatives, cold-pressed single-orchard olive oils, and cultured Normandy butter.',
            },
            {
              icon: Sparkles,
              title: 'Thermal White-Glove Care',
              body: 'Bespoke insulated vessels preserve crust blister, sear temperature, and plating architecture.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-[#141416]/10 bg-white p-6 space-y-3"
            >
              <pillar.icon className="h-5 w-5 text-[#9E782E]" />
              <h2 className="font-serif text-xl font-semibold">{pillar.title}</h2>
              <p className="text-sm text-[#141416]/70 leading-relaxed">{pillar.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Culinary Leadership */}
      <section className="bg-[#F2EDE3] py-16 sm:py-24 border-y border-[#141416]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              Culinary Leadership (Fictional Profiles)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              The Chefs Behind the Kitchens
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CHEFS.map((chef) => (
              <div
                key={chef.id}
                className="rounded-2xl border border-[#141416]/10 bg-white p-7 space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#141416] font-serif text-xl font-semibold text-[#DFC07C]">
                    {chef.monogram}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold">{chef.name}</h3>
                    <p className="text-xs font-medium text-[#9E782E]">{chef.role}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#141416]/55">
                  {chef.experience}
                </p>
                <p className="text-sm text-[#141416]/75 leading-relaxed">{chef.bio}</p>
                <p className="text-xs text-[#141416]/60 pt-2 border-t border-[#141416]/8">
                  Specialty: {chef.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center space-y-5">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
          Ready to Experience Tonight’s Tasting Menu?
        </h2>
        <p className="text-sm text-[#141416]/70 max-w-lg mx-auto">
          Explore our 24 creations or reach our concierge for bespoke private dinner curation.
        </p>
        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('menu')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
          >
            Explore the Menu
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="rounded-lg border border-[#141416]/20 bg-white px-6 py-3 text-sm font-semibold hover:bg-[#F2EDE3] transition-colors"
          >
            Contact Concierge
          </button>
        </div>
      </section>
    </div>
  );
};
