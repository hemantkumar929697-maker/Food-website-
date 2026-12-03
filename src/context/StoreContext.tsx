import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS, INITIAL_PRODUCTS } from '../data/catalog';
import { SAMPLE_CUSTOMERS, SAMPLE_ORDERS } from '../data/demoData';
import {
  CartItem,
  CategoryName,
  Coupon,
  CustomerProfile,
  Order,
  OrderStatus,
  Product,
  ProductCustomization,
  RoutePath,
} from '../types';

interface NavigateOptions {
  productId?: string;
  orderId?: string;
  category?: CategoryName | 'All';
}

interface StoreContextValue {
  route: RoutePath;
  selectedProductId: string | null;
  selectedOrderId: string | null;
  menuCategoryFilter: CategoryName | 'All';
  setMenuCategoryFilter: (cat: CategoryName | 'All') => void;
  navigate: (path: RoutePath, options?: NavigateOptions) => void;

  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'unitsSoldDemo'>) => void;
  toggleProductAvailability: (productId: string) => void;
  updateProductPrice: (productId: string, price: number) => void;

  cart: CartItem[];
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, customization?: ProductCustomization) => void;
  removeFromCart: (cartKey: string) => void;
  updateCartQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
  cartItemCount: number;

  appliedCoupon: Coupon | null;
  applyCouponCode: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  cartTotals: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    total: number;
    freeDeliveryThreshold: number;
  };

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  currentUser: CustomerProfile | null;
  customers: CustomerProfile[];
  signInDemoMember: () => void;
  signInDemoAdmin: () => void;
  signInWithEmail: (email: string, password: string) => { ok: boolean; message: string };
  registerCustomer: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => { ok: boolean; message: string };
  updateProfile: (updates: Partial<CustomerProfile>) => void;
  signOut: () => void;

  orders: Order[];
  placeOrder: (details: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    deliveryWindow: string;
    paymentMethod: string;
    notes?: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  reorderOrder: (order: Order) => void;

  newsletterSubscribedEmail: string | null;
  subscribeNewsletter: (email: string) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'gh_cart_v1',
  wishlist: 'gh_wishlist_v1',
  user: 'gh_user_v1',
  orders: 'gh_orders_v1',
  products: 'gh_products_v1',
  customers: 'gh_customers_v1',
  coupon: 'gh_coupon_v1',
  credentials: 'gh_demo_creds_v1',
};

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or strict privacy mode errors
  }
}

function demoHash(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `gh_${Math.abs(hash).toString(16)}`;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RoutePath>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [menuCategoryFilter, setMenuCategoryFilter] = useState<CategoryName | 'All'>('All');

  const [products, setProducts] = useState<Product[]>(() =>
    safeReadStorage<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, [
      {
        cartKey: 'wagyu-truffle-reserve-burger::std',
        productId: 'wagyu-truffle-reserve-burger',
        quantity: 1,
        selectedCustomization: INITIAL_PRODUCTS[0].customizations[0],
      },
    ])
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() =>
    safeReadStorage<Coupon | null>(STORAGE_KEYS.coupon, null)
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeReadStorage<string[]>(STORAGE_KEYS.wishlist, [
      'wagyu-truffle-reserve-burger',
      'saffron-maine-lobster-tagliolini',
      'valrhona-gold-fondant-tart',
    ])
  );
  const [customers, setCustomers] = useState<CustomerProfile[]>(() =>
    safeReadStorage<CustomerProfile[]>(STORAGE_KEYS.customers, SAMPLE_CUSTOMERS)
  );
  const [currentUser, setCurrentUser] = useState<CustomerProfile | null>(() =>
    safeReadStorage<CustomerProfile | null>(STORAGE_KEYS.user, null)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    safeReadStorage<Order[]>(STORAGE_KEYS.orders, SAMPLE_ORDERS)
  );
  const [newsletterSubscribedEmail, setNewsletterSubscribedEmail] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.products, products);
  }, [products]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.coupon, appliedCoupon);
  }, [appliedCoupon]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.wishlist, wishlist);
  }, [wishlist]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.customers, customers);
  }, [customers]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.user, currentUser);
  }, [currentUser]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) {
        setRoute('home');
        return;
      }
      const [segment, param] = hash.split('/');
      const validRoutes: RoutePath[] = [
        'home',
        'menu',
        'product',
        'about',
        'cart',
        'checkout',
        'confirmation',
        'account',
        'admin',
        'contact',
        'faq',
        'privacy',
        'terms',
      ];
      if (validRoutes.includes(segment as RoutePath)) {
        setRoute(segment as RoutePath);
        if (segment === 'product' && param) {
          setSelectedProductId(param);
        }
        if (segment === 'confirmation' && param) {
          setSelectedOrderId(param);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const navigate = (path: RoutePath, options?: NavigateOptions) => {
    if (options?.category) {
      setMenuCategoryFilter(options.category);
    }
    if (options?.productId) {
      setSelectedProductId(options.productId);
    }
    if (options?.orderId) {
      setSelectedOrderId(options.orderId);
    }
    setRoute(path);
    setIsCartDrawerOpen(false);
    let nextHash = `#/${path === 'home' ? '' : path}`;
    if (path === 'product' && options?.productId) {
      nextHash = `#/product/${options.productId}`;
    } else if (path === 'confirmation' && options?.orderId) {
      nextHash = `#/confirmation/${options.orderId}`;
    }
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (
    product: Product,
    quantity = 1,
    customization?: ProductCustomization
  ) => {
    if (!product.available) {
      showToast('This dish is currently sold out for tonight’s service.');
      return;
    }
    const chosen = customization ?? product.customizations[0];
    const cartKey = `${product.id}::${chosen?.id ?? 'std'}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          quantity,
          selectedCustomization: chosen,
        },
      ];
    });
    showToast(`${product.name} added to your bag.`);
  };

  const removeFromCart = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const updateCartQuantity = (cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.cartKey === cartKey ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod) return sum;
      const delta = item.selectedCustomization?.priceDelta ?? 0;
      return sum + (prod.price + delta) * item.quantity;
    }, 0);

    let discount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minSubtotal) {
      discount =
        appliedCoupon.type === 'percent'
          ? (subtotal * appliedCoupon.value) / 100
          : appliedCoupon.value;
    }
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const freeDeliveryThreshold = 100;
    const deliveryFee =
      subtotal === 0 ? 0 : subtotal >= freeDeliveryThreshold ? 0 : 8.5;
    const tax = discountedSubtotal * 0.085;
    const total = discountedSubtotal + deliveryFee + tax;

    return {
      subtotal: Number(subtotal.toFixed(2)),
      discount: Number(discount.toFixed(2)),
      deliveryFee: Number(deliveryFee.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
      freeDeliveryThreshold,
    };
  }, [cart, products, appliedCoupon]);

  const applyCouponCode = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Please enter a privilege code.' };
    }
    const found = COUPONS.find((c) => c.code === normalized);
    if (!found) {
      return {
        ok: false,
        message: 'Code not recognized. Try GOURMET15, WELCOME10, or CHEFGOLD.',
      };
    }
    if (cartTotals.subtotal < found.minSubtotal) {
      return {
        ok: false,
        message: `${found.code} requires a minimum subtotal of $${found.minSubtotal.toFixed(2)}.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `${found.code} applied: ${found.description}.` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from your saved cellar.');
        return prev.filter((id) => id !== productId);
      }
      showToast('Saved to your culinary wishlist.');
      return [...prev, productId];
    });
  };

  const signInDemoMember = () => {
    const member = customers.find((c) => c.id === 'cust-demo-member') ?? SAMPLE_CUSTOMERS[0];
    setCurrentUser(member);
    showToast(`Welcome back, ${member.name}.`);
  };

  const signInDemoAdmin = () => {
    const adminProfile: CustomerProfile = {
      id: 'admin-laurent',
      name: 'Laurent Moreau (Executive Admin)',
      email: 'director@gourmethouse.demo',
      phone: '+1 (212) 555-0100',
      address: 'Gourmet House Flagship Salon, Madison Ave',
      city: 'New York',
      postalCode: '10065',
      dietaryPreference: 'All',
      role: 'admin',
      tier: 'Founding',
      joinedAt: '2026-01-01',
      totalSpentDemo: 0,
      ordersCountDemo: 0,
      isDemoSample: true,
    };
    setCurrentUser(adminProfile);
    showToast('Signed in to Executive Admin session.');
  };

  const signInWithEmail = (
    email: string,
    password: string
  ): { ok: boolean; message: string } => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, message: 'Email and password are required.' };
    }
    const creds = safeReadStorage<Record<string, string>>(STORAGE_KEYS.credentials, {});
    const foundCustomer = customers.find((c) => c.email.toLowerCase() === cleanEmail);

    if (!foundCustomer) {
      return {
        ok: false,
        message: 'No account found with that email. Use Sign Up or Demo Sign-In.',
      };
    }
    if (foundCustomer.isDemoSample) {
      setCurrentUser(foundCustomer);
      showToast(`Signed in as ${foundCustomer.name}.`);
      return { ok: true, message: 'Signed in successfully.' };
    }
    if (creds[cleanEmail] !== demoHash(password)) {
      return { ok: false, message: 'Incorrect password for this account.' };
    }
    setCurrentUser(foundCustomer);
    showToast(`Welcome back, ${foundCustomer.name}.`);
    return { ok: true, message: 'Signed in successfully.' };
  };

  const registerCustomer = (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): { ok: boolean; message: string } => {
    const cleanEmail = data.email.trim().toLowerCase();
    if (customers.some((c) => c.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const creds = safeReadStorage<Record<string, string>>(STORAGE_KEYS.credentials, {});
    creds[cleanEmail] = demoHash(data.password);
    safeWriteStorage(STORAGE_KEYS.credentials, creds);

    const newCustomer: CustomerProfile = {
      id: `cust-${Date.now()}`,
      name: data.name.trim(),
      email: cleanEmail,
      phone: data.phone.trim(),
      address: '',
      city: 'New York',
      postalCode: '',
      dietaryPreference: 'All',
      role: 'customer',
      tier: 'Connoisseur',
      joinedAt: new Date().toISOString().slice(0, 10),
      totalSpentDemo: 0,
      ordersCountDemo: 0,
      isDemoSample: false,
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    setCurrentUser(newCustomer);
    showToast(`Welcome to Gourmet House, ${newCustomer.name}.`);
    return { ok: true, message: 'Account created.' };
  };

  const updateProfile = (updates: Partial<CustomerProfile>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setCustomers((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    showToast('Profile preferences saved.');
  };

  const signOut = () => {
    setCurrentUser(null);
    showToast('Signed out of your Gourmet House account.');
  };

  const placeOrder = (details: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
    deliveryWindow: string;
    paymentMethod: string;
    notes?: string;
  }): Order => {
    const orderId = `GH-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const items = cart.map((item) => {
      const prod = products.find((p) => p.id === item.productId)!;
      const unitPrice = prod.price + (item.selectedCustomization?.priceDelta ?? 0);
      return {
        productId: prod.id,
        name: prod.name,
        unitPrice,
        quantity: item.quantity,
        customizationLabel: item.selectedCustomization?.label,
        category: prod.category,
      };
    });

    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerId: currentUser?.id ?? 'guest-session',
      customerName: details.customerName,
      customerEmail: details.customerEmail,
      customerPhone: details.customerPhone,
      deliveryAddress: details.deliveryAddress,
      deliveryWindow: details.deliveryWindow,
      paymentMethod: details.paymentMethod,
      items,
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discount,
      couponCode: appliedCoupon?.code,
      deliveryFee: cartTotals.deliveryFee,
      tax: cartTotals.tax,
      total: cartTotals.total,
      status: 'Preparing',
      notes: details.notes,
      isDemoSample: false,
    };

    setOrders((prev) => [newOrder, ...prev]);
    if (currentUser) {
      updateProfile({
        totalSpentDemo: Number((currentUser.totalSpentDemo + newOrder.total).toFixed(2)),
        ordersCountDemo: currentUser.ordersCountDemo + 1,
      });
    }
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} updated to ${status}.`);
  };

  const reorderOrder = (order: Order) => {
    let added = 0;
    order.items.forEach((snap) => {
      const prod = products.find((p) => p.id === snap.productId);
      if (prod && prod.available) {
        addToCart(prod, snap.quantity);
        added += 1;
      }
    });
    if (added > 0) {
      setIsCartDrawerOpen(true);
    }
  };

  const addProduct = (
    draft: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'unitsSoldDemo'>
  ) => {
    const slug = `${draft.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
    const newProduct: Product = {
      ...draft,
      id: slug,
      rating: 4.9,
      reviewCount: 1,
      unitsSoldDemo: 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`${newProduct.name} published to menu.`);
  };

  const toggleProductAvailability = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, available: !p.available } : p))
    );
  };

  const updateProductPrice = (productId: string, price: number) => {
    if (Number.isNaN(price) || price <= 0) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: Number(price.toFixed(2)) } : p))
    );
    showToast('Menu pricing updated.');
  };

  const subscribeNewsletter = (email: string) => {
    setNewsletterSubscribedEmail(email);
    showToast('Thank you for joining the Gourmet House Private Dispatch.');
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductId,
        selectedOrderId,
        menuCategoryFilter,
        setMenuCategoryFilter,
        navigate,
        products,
        addProduct,
        toggleProductAvailability,
        updateProductPrice,
        cart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartItemCount,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        cartTotals,
        wishlist,
        toggleWishlist,
        currentUser,
        customers,
        signInDemoMember,
        signInDemoAdmin,
        signInWithEmail,
        registerCustomer,
        updateProfile,
        signOut,
        orders,
        placeOrder,
        updateOrderStatus,
        reorderOrder,
        newsletterSubscribedEmail,
        subscribeNewsletter,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
