import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  DollarSign,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORY_LIST } from '../data/catalog';
import { DAILY_REVENUE_SERIES, THIRTY_DAY_SERIES } from '../data/demoData';
import { CategoryName, DietaryType, OrderStatus } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const {
    orders,
    products,
    customers,
    updateOrderStatus,
    toggleProductAvailability,
    updateProductPrice,
    addProduct,
  } = useStore();

  const [section, setSection] = useState<'overview' | 'orders' | 'products' | 'customers'>('overview');
  const [chartWindow, setChartWindow] = useState<'7d' | '30d'>('7d');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Order filters
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | OrderStatus>('All');
  const [orderSearch, setOrderSearch] = useState('');

  // Product filters & add modal
  const [productSearch, setProductSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState('');

  // Customer search
  const [customerSearch, setCustomerSearch] = useState('');

  // New Product form
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<CategoryName>('Burgers');
  const [newPrice, setNewPrice] = useState('34.00');
  const [newDietary, setNewDietary] = useState<DietaryType>('Non-Veg');
  const [newDesc, setNewDesc] = useState('');
  const [newFormError, setNewFormError] = useState('');

  // Demo baseline + live session metrics
  const sessionAddedOrders = orders.filter((o) => !o.isDemoSample);
  const sessionRevenue = sessionAddedOrders.reduce((s, o) => s + o.total, 0);
  const baselineRevenue = 43760; // matches 7-day demo series sum
  const totalRevenue = baselineRevenue + sessionRevenue;
  const totalOrdersCount = 458 + sessionAddedOrders.length;
  const totalCustomersCount = 312 + customers.filter((c) => !c.isDemoSample).length;
  const avgOrderValue = totalRevenue / Math.max(1, totalOrdersCount);

  const chartSeries = useMemo(() => {
    if (chartWindow === '7d') {
      return DAILY_REVENUE_SERIES.map((point, idx) =>
        idx === DAILY_REVENUE_SERIES.length - 1
          ? {
              ...point,
              revenue: point.revenue + sessionRevenue,
              orders: point.orders + sessionAddedOrders.length,
            }
          : point
      );
    }
    return THIRTY_DAY_SERIES.map((point, idx) =>
      idx === THIRTY_DAY_SERIES.length - 1
        ? {
            ...point,
            revenue: point.revenue + sessionRevenue,
            orders: point.orders + sessionAddedOrders.length,
          }
        : point
    );
  }, [chartWindow, sessionRevenue, sessionAddedOrders.length]);

  const maxChartRevenue = Math.max(...chartSeries.map((d) => d.revenue), 1);

  const categoryRevenue = useMemo(() => {
    const totals: Record<CategoryName, number> = {
      Burgers: 0,
      Pizza: 0,
      Pasta: 0,
      'Indian Cuisine': 0,
      Desserts: 0,
      Beverages: 0,
    };
    products.forEach((p) => {
      totals[p.category] += p.price * p.unitsSoldDemo;
    });
    orders
      .filter((o) => !o.isDemoSample)
      .forEach((o) => {
        o.items.forEach((i) => {
          totals[i.category] += i.unitPrice * i.quantity;
        });
      });
    const maxVal = Math.max(...Object.values(totals), 1);
    return CATEGORY_LIST.map((c) => ({
      name: c.name,
      revenue: totals[c.name],
      pct: Math.round((totals[c.name] / maxVal) * 100),
    })).sort((a, b) => b.revenue - a.revenue);
  }, [products, orders]);

  const popularProducts = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.unitsSoldDemo * b.price - a.unitsSoldDemo * a.price)
        .slice(0, 5),
    [products]
  );

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus = orderStatusFilter === 'All' || o.status === orderStatusFilter;
      const matchSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const filteredCustomers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [customers, customerSearch]);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(newPrice);
    if (newName.trim().length < 3) {
      setNewFormError('Dish name must be at least 3 characters.');
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setNewFormError('Please enter a valid USD price.');
      return;
    }
    if (newDesc.trim().length < 10) {
      setNewFormError('Please add a brief culinary description.');
      return;
    }

    addProduct({
      name: newName.trim(),
      category: newCategory,
      price: Number(numericPrice.toFixed(2)),
      dietary: newDietary,
      description: newDesc.trim(),
      longDescription: newDesc.trim(),
      ingredients: ['Chef Selection', 'Seasonal Garnish'],
      allergens: [],
      prepTime: '18 mins',
      calories: 650,
      featured: true,
      bestSeller: false,
      available: true,
      illustrationStyle:
        newCategory === 'Burgers'
          ? 'burger-shortrib'
          : newCategory === 'Pizza'
            ? 'pizza-bianco'
            : newCategory === 'Pasta'
              ? 'pasta-cacio'
              : newCategory === 'Indian Cuisine'
                ? 'indian-biryani'
                : newCategory === 'Desserts'
                  ? 'dessert-millefeuille'
                  : 'drink-yuzu',
      pairingNote: 'Curated chef pairing available upon request',
      customizations: [{ id: 'std', label: 'Chef Standard Preparation', priceDelta: 0 }],
    });

    setNewName('');
    setNewDesc('');
    setNewPrice('34.00');
    setNewFormError('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen text-[#141416]">
      {/* Executive Header */}
      <section className="bg-[#0D0D0F] text-[#FAF8F4] border-b border-white/10 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07C]">
              Executive Operations · Sample Data & Live Session Orders
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              Gourmet House Admin Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
                { id: 'products', label: `Products (${products.length})`, icon: Package },
                { id: 'customers', label: `Customers (${customers.length})`, icon: Users },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  section === tab.id
                    ? 'bg-[#C59B49] text-[#0D0D0F]'
                    : 'bg-[#17171B] text-[#FAF8F4]/75 border border-white/10 hover:text-[#FAF8F4]'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* KPI Strip (Always visible in overview, compact summary) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              label: 'Total Revenue (Demo)',
              value: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
              note: sessionRevenue > 0 ? `+$${sessionRevenue.toFixed(2)} live session` : '7-day sample baseline',
              icon: DollarSign,
            },
            {
              label: 'Total Orders (Demo)',
              value: totalOrdersCount.toLocaleString('en-US'),
              note: `${orders.filter((o) => o.status === 'Preparing').length} currently preparing`,
              icon: ShoppingBag,
            },
            {
              label: 'Total Customers (Demo)',
              value: totalCustomersCount.toLocaleString('en-US'),
              note: 'Founding, Reserve & Connoisseur tiers',
              icon: Users,
            },
            {
              label: 'Average Order Value',
              value: `$${avgOrderValue.toFixed(2)}`,
              note: 'USD per white-glove order',
              icon: Star,
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-[#141416]/10 bg-white p-5 space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#141416]/60">
                <span>{kpi.label}</span>
                <kpi.icon className="h-4 w-4 text-[#9E782E]" />
              </div>
              <p className="font-mono text-2xl font-semibold tabular-nums">{kpi.value}</p>
              <p className="text-xs text-[#141416]/55">{kpi.note}</p>
            </div>
          ))}
        </div>

        {/* OVERVIEW SECTION */}
        {section === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Revenue Trend Interactive Chart */}
              <div className="lg:col-span-7 rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">Revenue Analytics (Sample)</h2>
                    <p className="text-xs text-[#141416]/60">
                      Interactive bar visualization · Updates live as demo orders are placed
                    </p>
                  </div>
                  <div className="inline-flex rounded-lg bg-[#F2EDE3] p-1">
                    <button
                      type="button"
                      onClick={() => setChartWindow('7d')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                        chartWindow === '7d' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#141416]/65'
                      }`}
                    >
                      7 Days
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartWindow('30d')}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                        chartWindow === '30d' ? 'bg-white text-[#141416] shadow-xs' : 'text-[#141416]/65'
                      }`}
                    >
                      30 Days
                    </button>
                  </div>
                </div>

                {/* Custom Accessible SVG Bar Chart */}
                <div className="relative pt-4">
                  <div className="grid grid-cols-7 gap-3 items-end h-56" style={{ gridTemplateColumns: `repeat(${chartSeries.length}, minmax(0, 1fr))` }}>
                    {chartSeries.map((pt, idx) => {
                      const heightPct = Math.max(12, Math.round((pt.revenue / maxChartRevenue) * 100));
                      const isHovered = hoveredIdx === idx;
                      return (
                        <div
                          key={pt.day}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className="flex flex-col items-center justify-end h-full gap-2 group cursor-pointer"
                        >
                          <div className="text-[11px] font-mono tabular-nums text-[#141416]/75 opacity-90">
                            ${(pt.revenue / 1000).toFixed(1)}k
                          </div>
                          <div className="w-full flex-1 flex items-end">
                            <div
                              style={{ height: `${heightPct}%` }}
                              className={`w-full rounded-t-lg transition-all duration-200 ${
                                isHovered ? 'bg-[#C59B49]' : 'bg-[#141416]'
                              }`}
                            />
                          </div>
                          <span className="text-xs font-medium text-[#141416]/70">{pt.day}</span>
                        </div>
                      );
                    })}
                  </div>
                  {hoveredIdx !== null && chartSeries[hoveredIdx] && (
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-[#FAF8F4] border border-[#141416]/10 px-4 py-2 text-xs">
                      <span className="font-semibold">{chartSeries[hoveredIdx].day} Summary</span>
                      <span className="font-mono tabular-nums text-[#9E782E]">
                        ${chartSeries[hoveredIdx].revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })} ·{' '}
                        {chartSeries[hoveredIdx].orders} orders
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Category Revenue Breakdown */}
              <div className="lg:col-span-5 rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-semibold">Category Share (Sample)</h2>
                  <p className="text-xs text-[#141416]/60">Estimated sample revenue by kitchen</p>
                </div>

                <div className="space-y-4">
                  {categoryRevenue.map((cat) => (
                    <div key={cat.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">{cat.name}</span>
                        <span className="font-mono tabular-nums text-[#141416]/75">
                          ${cat.revenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F2EDE3] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#C59B49]"
                          style={{ width: `${cat.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Popular Products & Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold">Popular Dishes</h2>
                  <button
                    type="button"
                    onClick={() => setSection('products')}
                    className="text-xs font-semibold text-[#9E782E] hover:underline"
                  >
                    Manage All
                  </button>
                </div>
                <div className="divide-y divide-[#141416]/8">
                  {popularProducts.map((dish, idx) => (
                    <div key={dish.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">
                          0{idx + 1}. {dish.name}
                        </p>
                        <p className="text-xs text-[#141416]/55">
                          {dish.category} · {dish.unitsSoldDemo} sample orders
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums shrink-0">
                        ${(dish.unitsSoldDemo * dish.price).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl font-semibold">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setSection('orders')}
                    className="text-xs font-semibold text-[#9E782E] hover:underline"
                  >
                    Manage Orders
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#141416]/10 text-[#141416]/55 uppercase tracking-wider">
                        <th className="py-2.5 pr-3">Order ID</th>
                        <th className="py-2.5 pr-3">Guest</th>
                        <th className="py-2.5 pr-3">Status</th>
                        <th className="py-2.5 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141416]/8">
                      {orders.slice(0, 6).map((ord) => (
                        <tr key={ord.id} className="hover:bg-[#FAF8F4]">
                          <td className="py-3 pr-3 font-mono font-medium">{ord.id}</td>
                          <td className="py-3 pr-3 font-medium">{ord.customerName}</td>
                          <td className="py-3 pr-3">{ord.status}</td>
                          <td className="py-3 text-right font-mono tabular-nums font-semibold">
                            ${ord.total.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS MANAGEMENT */}
        {section === 'orders' && (
          <div className="rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold">Order Management</h2>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#141416]/45" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search ID or guest..."
                    className="rounded-lg border border-[#141416]/15 pl-8 pr-3 py-2 text-xs focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value as 'All' | OrderStatus)}
                  aria-label="Filter orders by status"
                  className="rounded-lg border border-[#141416]/15 bg-white px-3 py-2 text-xs font-medium"
                >
                  <option value="All">All Statuses</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#141416]/10 text-[#141416]/55 uppercase tracking-wider">
                    <th className="py-3 pr-4">Order ID</th>
                    <th className="py-3 pr-4">Guest & Email</th>
                    <th className="py-3 pr-4">Items</th>
                    <th className="py-3 pr-4">Origin</th>
                    <th className="py-3 pr-4">Status Control</th>
                    <th className="py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141416]/8">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#FAF8F4]">
                      <td className="py-3.5 pr-4 font-mono font-semibold">{ord.id}</td>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold">{ord.customerName}</p>
                        <p className="text-[#141416]/55">{ord.customerEmail}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-[#141416]/75">
                        {ord.items.reduce((s, i) => s + i.quantity, 0)} items
                      </td>
                      <td className="py-3.5 pr-4 text-[#141416]/60">
                        {ord.isDemoSample ? 'Sample Record' : 'Live Session'}
                      </td>
                      <td className="py-3.5 pr-4">
                        <select
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                          aria-label={`Update status for ${ord.id}`}
                          className="rounded-md border border-[#141416]/15 bg-white px-2.5 py-1.5 text-xs font-medium"
                        >
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3.5 text-right font-mono font-semibold tabular-nums">
                        ${ord.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCT MANAGEMENT */}
        {section === 'products' && (
          <div className="rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold">Menu & Product Management</h2>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#141416]/45" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter menu items..."
                    className="rounded-lg border border-[#141416]/15 pl-8 pr-3 py-2 text-xs focus:border-[#9E782E] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#141416] px-4 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#9E782E] transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add New Dish
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#141416]/10 text-[#141416]/55 uppercase tracking-wider">
                    <th className="py-3 pr-4">Dish Name</th>
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 pr-4">Diet</th>
                    <th className="py-3 pr-4">Price (USD)</th>
                    <th className="py-3 pr-4">Availability</th>
                    <th className="py-3 text-right">Sample Units</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141416]/8">
                  {filteredProducts.map((prod) => (
                    <tr key={prod.id} className="hover:bg-[#FAF8F4]">
                      <td className="py-3.5 pr-4 font-semibold">{prod.name}</td>
                      <td className="py-3.5 pr-4 text-[#141416]/70">{prod.category}</td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={
                            prod.dietary === 'Veg'
                              ? 'text-[#1F6E4A] font-semibold'
                              : 'text-[#8E2A2A] font-semibold'
                          }
                        >
                          {prod.dietary}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 font-mono tabular-nums">
                        {editingPriceId === prod.id ? (
                          <div className="inline-flex items-center gap-1.5">
                            <input
                              type="number"
                              step="0.5"
                              value={priceDraft}
                              onChange={(e) => setPriceDraft(e.target.value)}
                              className="w-20 rounded border border-[#9E782E] px-2 py-1 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                updateProductPrice(prod.id, Number(priceDraft));
                                setEditingPriceId(null);
                              }}
                              className="font-sans text-[11px] font-semibold text-[#1F6E4A]"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPriceId(prod.id);
                              setPriceDraft(prod.price.toFixed(2));
                            }}
                            className="hover:text-[#9E782E] underline decoration-dotted"
                          >
                            ${prod.price.toFixed(2)}
                          </button>
                        )}
                      </td>
                      <td className="py-3.5 pr-4">
                        <button
                          type="button"
                          onClick={() => toggleProductAvailability(prod.id)}
                          className={`rounded-md px-2.5 py-1 text-[11px] font-semibold border ${
                            prod.available
                              ? 'border-[#1F6E4A]/30 bg-[#1F6E4A]/10 text-[#1F6E4A]'
                              : 'border-[#8E2A2A]/30 bg-[#8E2A2A]/10 text-[#8E2A2A]'
                          }`}
                        >
                          {prod.available ? 'Available' : 'Sold Out'}
                        </button>
                      </td>
                      <td className="py-3.5 text-right font-mono tabular-nums">
                        {prod.unitsSoldDemo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CUSTOMER MANAGEMENT */}
        {section === 'customers' && (
          <div className="rounded-2xl border border-[#141416]/10 bg-white p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-semibold">Customer Directory (Sample)</h2>
                <p className="text-xs text-[#141416]/60">
                  Fictional member profiles plus any accounts created during this session
                </p>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#141416]/45" />
                <input
                  type="text"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="Search member or city..."
                  className="rounded-lg border border-[#141416]/15 pl-8 pr-3 py-2 text-xs focus:border-[#9E782E] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#141416]/10 text-[#141416]/55 uppercase tracking-wider">
                    <th className="py-3 pr-4">Member</th>
                    <th className="py-3 pr-4">City</th>
                    <th className="py-3 pr-4">Tier</th>
                    <th className="py-3 pr-4">Preference</th>
                    <th className="py-3 pr-4 text-right">Orders</th>
                    <th className="py-3 text-right">Total Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141416]/8">
                  {filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-[#FAF8F4]">
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-[#141416]/55">{c.email}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-[#141416]/75">{c.city || 'New York'}</td>
                      <td className="py-3.5 pr-4 font-medium text-[#9E782E]">{c.tier}</td>
                      <td className="py-3.5 pr-4">{c.dietaryPreference}</td>
                      <td className="py-3.5 pr-4 text-right font-mono tabular-nums">
                        {c.ordersCountDemo}
                      </td>
                      <td className="py-3.5 text-right font-mono font-semibold tabular-nums">
                        ${c.totalSpentDemo.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add New Dish Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#141416]/15 bg-white p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold">Publish New Dish</h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                aria-label="Close modal"
                className="text-[#141416]/60 hover:text-[#141416]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {newFormError && (
              <p className="text-xs text-[#8E2A2A] bg-[#8E2A2A]/8 rounded-lg px-3 py-2">
                {newFormError}
              </p>
            )}

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label htmlFor="np-name" className="block text-xs font-semibold mb-1">
                  Dish Name
                </label>
                <input
                  id="np-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Smoked Foie Gras & Black Fig Crostini"
                  className="w-full rounded-lg border border-[#141416]/15 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="np-cat" className="block text-xs font-semibold mb-1">
                    Category
                  </label>
                  <select
                    id="np-cat"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as CategoryName)}
                    className="w-full rounded-lg border border-[#141416]/15 bg-white px-3 py-2 text-sm"
                  >
                    {CATEGORY_LIST.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="np-price" className="block text-xs font-semibold mb-1">
                    Price (USD)
                  </label>
                  <input
                    id="np-price"
                    type="number"
                    step="0.5"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#141416]/15 px-3 py-2 text-sm font-mono"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="np-diet" className="block text-xs font-semibold mb-1">
                  Dietary Label
                </label>
                <select
                  id="np-diet"
                  value={newDietary}
                  onChange={(e) => setNewDietary(e.target.value as DietaryType)}
                  className="w-full rounded-lg border border-[#141416]/15 bg-white px-3 py-2 text-sm"
                >
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Veg">Veg</option>
                </select>
              </div>
              <div>
                <label htmlFor="np-desc" className="block text-xs font-semibold mb-1">
                  Culinary Description
                </label>
                <textarea
                  id="np-desc"
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full rounded-lg border border-[#141416]/15 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg border border-[#141416]/15 px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#141416] px-5 py-2 text-xs font-semibold text-[#FAF8F4] hover:bg-[#9E782E]"
                >
                  Publish to Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
