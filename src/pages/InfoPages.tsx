import React, { useState } from 'react';
import { Check, ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Dining & Catering');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email.';
    if (message.trim().length < 10)
      next.message = 'Please share at least 10 characters about your inquiry.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
    showToast('Your concierge message has been recorded (demo).');
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
            Concierge & Private Events
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1.5">
            Contact Gourmet House
          </h1>
          <p className="text-sm sm:text-base text-[#141416]/70 mt-3">
            Inquire about private chef tastings, bespoke event catering, dietary accommodations,
            or white-glove delivery coverage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            {[
              {
                icon: MapPin,
                label: 'Flagship Salon (Fictional)',
                value: '740 Madison Avenue, New York, NY 10065',
              },
              {
                icon: Phone,
                label: 'Guest Concierge',
                value: '+1 (212) 555-0180',
              },
              {
                icon: Mail,
                label: 'Private Dining Desk',
                value: 'concierge@gourmethouse.demo',
              },
              {
                icon: Clock,
                label: 'Kitchen & Delivery Hours',
                value: 'Daily · 11:30 AM – 11:00 PM EST',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#141416]/10 bg-white p-5 flex items-start gap-4"
              >
                <item.icon className="h-5 w-5 text-[#9E782E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141416]/55">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium mt-1">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#141416]/10 bg-white p-7 sm:p-9">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1F6E4A]/10 text-[#1F6E4A]">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="font-serif text-3xl font-semibold">Inquiry Received</h2>
                <p className="text-sm text-[#141416]/70 max-w-md mx-auto">
                  Thank you, {name}. Our fictional concierge team has logged your inquiry under {topic}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="rounded-lg border border-[#141416]/20 px-5 py-2.5 text-xs font-semibold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold">Send a Direct Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                    />
                    {errors.name && <p className="text-xs text-[#8E2A2A] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                    />
                    {errors.email && <p className="text-xs text-[#8E2A2A] mt-1">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="c-topic" className="block text-xs font-semibold mb-1.5">
                    Inquiry Subject
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-[#141416]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  >
                    <option>Private Dining & Catering</option>
                    <option>Dietary & Allergen Consultation</option>
                    <option>White-Glove Delivery Support</option>
                    <option>Corporate Gifting & Privileges</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred dates, guest count, or questions..."
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                  {errors.message && <p className="text-xs text-[#8E2A2A] mt-1">{errors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#141416] px-6 py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
                >
                  Send to Concierge
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    {
      q: 'How does the simulated online ordering and payment system work?',
      a: 'GOURMET HOUSE is a complete luxury e-commerce demonstration. All dishes, ratings, customer records, and payment selections run in a local demo environment. When you place an order at checkout, a realistic confirmation receipt and order history record are generated without processing real money or card charges.',
    },
    {
      q: 'How are hot and cold dishes preserved during white-glove delivery?',
      a: 'Our couriers transport orders in dual-zone thermal carriers: wood-fired pizzas and Wagyu burgers rest in breathable cedar-lined warmers to preserve crust crispness, while burrata, patisserie, and crystal ice elixirs travel chilled.',
    },
    {
      q: 'Which privilege coupon codes are active in this showcase?',
      a: 'You may test GOURMET15 (15% off orders $60+), WELCOME10 ($10 off orders $40+), and CHEFGOLD (20% off orders $120+) in the Order Bag or Cart Page.',
    },
    {
      q: 'How do you handle vegetarian dishes and allergen cross-contact?',
      a: 'Every dish is explicitly labeled Veg or Non-Veg with transparent allergen disclosures. In our kitchens, vegetarian tandoor skewers, sourdough pizzas, and handmade pastas utilize dedicated preparation surfaces.',
    },
    {
      q: 'Can I preview the Admin Dashboard?',
      a: 'Yes. Select "Admin" in the top navigation bar to view live sample KPIs, revenue charts, order status controls, product pricing/availability management, and the customer directory.',
    },
  ];

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
            Guest Guidance
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold mt-1.5">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="divide-y divide-[#141416]/10 rounded-2xl border border-[#141416]/10 bg-white">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl font-semibold">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#9E782E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-[#141416]/75">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => (
  <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
    <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
        Legal & Transparency
      </p>
      <h1 className="font-serif text-4xl font-semibold">Privacy Policy</h1>
      <div className="rounded-2xl border border-[#141416]/10 bg-white p-8 space-y-5 text-sm leading-relaxed text-[#141416]/80">
        <p>
          <strong>Demo Environment Notice:</strong> GOURMET HOUSE is a fictional luxury culinary
          brand created for digital product demonstration. All pre-loaded customers, orders,
          reviews, and revenue figures are sample data.
        </p>
        <p>
          <strong>Local Browser Persistence:</strong> Items added to your bag, wishlist
          selections, sample account preferences, and simulated orders are stored exclusively in
          your browser’s local storage so your session remains intact across page reloads.
        </p>
        <p>
          <strong>No Financial Data Collection:</strong> Checkout operates strictly as a
          simulated payment preview. Do not enter real credit card numbers or sensitive personal
          credentials.
        </p>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
    <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
        Legal & Transparency
      </p>
      <h1 className="font-serif text-4xl font-semibold">Terms & Conditions</h1>
      <div className="rounded-2xl border border-[#141416]/10 bg-white p-8 space-y-5 text-sm leading-relaxed text-[#141416]/80">
        <p>
          <strong>1. Fictional Showcase Scope:</strong> GOURMET HOUSE does not operate physical
          restaurants or fulfill actual food deliveries. Menu pricing, delivery windows, and
          tasting notes are illustrative examples.
        </p>
        <p>
          <strong>2. Simulated Transactions:</strong> Placing an order through the Checkout view
          creates a simulated confirmation receipt within this application only. No real payments,
          authorizations, or shipments are initiated.
        </p>
        <p>
          <strong>3. Privilege Codes:</strong> Promotional codes such as GOURMET15, WELCOME10,
          and CHEFGOLD apply simulated discounts within the interactive order bag calculator.
        </p>
      </div>
    </div>
  </div>
);
