import React, { useEffect, useState } from 'react';
import { Heart, LogOut, Package, RotateCcw, ShieldCheck, User } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export const AccountPage: React.FC = () => {
  const {
    currentUser,
    signInDemoMember,
    signInDemoAdmin,
    signInWithEmail,
    registerCustomer,
    updateProfile,
    signOut,
    orders,
    reorderOrder,
    wishlist,
    products,
    navigate,
  } = useStore();

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'wishlist'>('profile');

  // Auth form fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  // Profile editing state
  const [editName, setEditName] = useState(currentUser?.name ?? '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone ?? '');
  const [editAddress, setEditAddress] = useState(currentUser?.address ?? '');
  const [editCity, setEditCity] = useState(currentUser?.city ?? '');
  const [editDietary, setEditDietary] = useState<'All' | 'Veg' | 'Non-Veg'>(
    currentUser?.dietaryPreference ?? 'All'
  );

  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name);
      setEditPhone(currentUser.phone);
      setEditAddress(currentUser.address);
      setEditCity(currentUser.city);
      setEditDietary(currentUser.dietaryPreference);
    }
  }, [currentUser]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signInWithEmail(loginEmail, loginPassword);
    if (!res.ok) setAuthMessage(res.message);
    else setAuthMessage(null);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (regName.trim().length < 2) {
      setAuthMessage('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setAuthMessage('Please enter a valid email address.');
      return;
    }
    if (regPassword.length < 6) {
      setAuthMessage('Password must be at least 6 characters.');
      return;
    }
    const res = registerCustomer({
      name: regName,
      email: regEmail,
      phone: regPhone || '+1 (212) 555-0100',
      password: regPassword,
    });
    if (!res.ok) setAuthMessage(res.message);
    else setAuthMessage(null);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim() || currentUser?.name,
      phone: editPhone.trim(),
      address: editAddress.trim(),
      city: editCity.trim(),
      dietaryPreference: editDietary,
    });
  };

  const savedProducts = products.filter((p) => wishlist.includes(p.id));
  const userOrders = currentUser
    ? orders.filter(
        (o) =>
          o.customerId === currentUser.id ||
          o.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
      )
    : [];

  if (!currentUser) {
    return (
      <div className="bg-[#FAF8F4] min-h-screen py-14 sm:py-20">
        <div className="mx-auto max-w-lg px-4">
          <div className="rounded-2xl border border-[#141416]/10 bg-white p-8 sm:p-10 shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
                Private Member Access · Demo Auth
              </p>
              <h1 className="font-serif text-3xl font-semibold">
                {authMode === 'login' ? 'Sign In to Gourmet House' : 'Create Member Account'}
              </h1>
              <p className="text-xs text-[#141416]/60">
                Access your order history, culinary wishlist, and saved delivery preferences.
              </p>
            </div>

            {/* Mode Switch */}
            <div className="grid grid-cols-2 rounded-lg bg-[#F2EDE3] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthMessage(null);
                }}
                className={`rounded-md py-2 text-xs font-semibold transition-all ${
                  authMode === 'login' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#141416]/65'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthMessage(null);
                }}
                className={`rounded-md py-2 text-xs font-semibold transition-all ${
                  authMode === 'signup' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#141416]/65'
                }`}
              >
                Create Account
              </button>
            </div>

            {authMessage && (
              <div className="rounded-lg border border-[#8E2A2A]/30 bg-[#8E2A2A]/8 px-3.5 py-2.5 text-xs text-[#8E2A2A]">
                {authMessage}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-xs font-semibold mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="evelyn@gourmethouse.demo"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="login-password" className="block text-xs font-semibold mb-1.5">
                    Password
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#141416] py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
                >
                  Sign In
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-semibold mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+1 (212) 555-0148"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="reg-pass" className="block text-xs font-semibold mb-1.5">
                    Password (min 6 characters)
                  </label>
                  <input
                    id="reg-pass"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a password"
                    className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#141416] py-3 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
                >
                  Create Account
                </button>
              </form>
            )}

            {/* Instant Demo Shortcuts */}
            <div className="pt-5 border-t border-[#141416]/10 space-y-2.5">
              <p className="text-xs text-center text-[#141416]/55">
                Instant Demo Access (Sample Accounts)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={signInDemoMember}
                  className="rounded-lg border border-[#C59B49] bg-[#F2EDE3] px-3 py-2.5 text-xs font-semibold text-[#141416] hover:bg-[#C59B49]/25 transition-colors"
                >
                  Demo Member (Evelyn)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    signInDemoAdmin();
                    navigate('admin');
                  }}
                  className="rounded-lg border border-[#141416]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#141416] hover:bg-[#F2EDE3] transition-colors"
                >
                  Demo Admin Console
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Account Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#141416]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E782E]">
              {currentUser.tier} Tier · {currentUser.role === 'admin' ? 'Executive Admin' : 'Private Member'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              {currentUser.name}
            </h1>
            <p className="text-sm text-[#141416]/65 mt-0.5">{currentUser.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentUser.role === 'admin' && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C59B49] px-4 py-2.5 text-xs font-semibold text-[#0D0D0F] hover:bg-[#DFC07C] transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Open Admin Dashboard
              </button>
            )}
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-lg border border-[#141416]/15 bg-white px-4 py-2.5 text-xs font-semibold hover:bg-[#F2EDE3] transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Account Tabs */}
        <div className="flex items-center gap-2 border-b border-[#141416]/10 pb-3 overflow-x-auto">
          {[
            { id: 'profile' as const, label: 'Profile & Preferences', icon: User },
            { id: 'orders' as const, label: `Order History (${userOrders.length})`, icon: Package },
            { id: 'wishlist' as const, label: `Wishlist (${savedProducts.length})`, icon: Heart },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#141416] text-[#FAF8F4]'
                  : 'bg-white border border-[#141416]/10 text-[#141416]/75 hover:border-[#C59B49]'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-2xl rounded-2xl border border-[#141416]/10 bg-white p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl font-semibold">Member Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold mb-1.5">
                  Full Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-phone" className="block text-xs font-semibold mb-1.5">
                  Mobile Number
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="prof-addr" className="block text-xs font-semibold mb-1.5">
                  Default Delivery Address
                </label>
                <input
                  id="prof-addr"
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-city" className="block text-xs font-semibold mb-1.5">
                  City
                </label>
                <input
                  id="prof-city"
                  type="text"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full rounded-lg border border-[#141416]/15 px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-diet" className="block text-xs font-semibold mb-1.5">
                  Dietary Preference
                </label>
                <select
                  id="prof-diet"
                  value={editDietary}
                  onChange={(e) => setEditDietary(e.target.value as 'All' | 'Veg' | 'Non-Veg')}
                  className="w-full rounded-lg border border-[#141416]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#9E782E] focus:outline-none"
                >
                  <option value="All">No Restriction (All Dishes)</option>
                  <option value="Veg">Vegetarian Only</option>
                  <option value="Non-Veg">Includes Prime Meats & Seafood</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-[#141416] px-6 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
            >
              Save Profile Changes
            </button>
          </form>
        )}

        {/* Order History Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            {userOrders.length === 0 ? (
              <div className="rounded-2xl border border-[#141416]/10 bg-white p-12 text-center space-y-3">
                <p className="font-serif text-2xl font-semibold">No orders recorded yet</p>
                <p className="text-sm text-[#141416]/65">
                  Place a simulated order from the menu to see it tracked here.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('menu')}
                  className="rounded-lg bg-[#141416] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4]"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              userOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#141416]/8">
                    <div>
                      <p className="font-mono text-xs text-[#9E782E] font-medium">
                        {order.id} {order.isDemoSample ? '· Sample Record' : '· Session Order'}
                      </p>
                      <p className="text-xs text-[#141416]/55 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}{' '}
                        · {order.deliveryWindow}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold text-[#141416]">
                        Status: {order.status}
                      </span>
                      <span className="font-mono text-base font-semibold tabular-nums">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-sm">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[#141416]/80">
                        <span>
                          {item.quantity} × {item.name}
                        </span>
                        <span className="font-mono tabular-nums">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('confirmation', { orderId: order.id })}
                      className="text-xs font-semibold text-[#9E782E] hover:underline"
                    >
                      View Full Receipt
                    </button>
                    <button
                      type="button"
                      onClick={() => reorderOrder(order)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#141416]/15 px-3.5 py-2 text-xs font-semibold hover:bg-[#F2EDE3] transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reorder to Bag
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div>
            {savedProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#141416]/10 bg-white p-12 text-center space-y-3">
                <p className="font-serif text-2xl font-semibold">Your culinary wishlist is empty</p>
                <p className="text-sm text-[#141416]/65">
                  Tap the heart icon on any dish to save it for future evenings.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('menu')}
                  className="rounded-lg bg-[#141416] px-5 py-2.5 text-xs font-semibold text-[#FAF8F4]"
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {savedProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
