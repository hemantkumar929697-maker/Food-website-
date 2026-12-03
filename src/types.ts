export type CategoryName =
  | 'Burgers'
  | 'Pizza'
  | 'Pasta'
  | 'Indian Cuisine'
  | 'Desserts'
  | 'Beverages';

export type DietaryType = 'Veg' | 'Non-Veg';

export type RoutePath =
  | 'home'
  | 'menu'
  | 'product'
  | 'about'
  | 'cart'
  | 'checkout'
  | 'confirmation'
  | 'account'
  | 'admin'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms';

export interface ProductCustomization {
  id: string;
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryName;
  price: number;
  rating: number;
  reviewCount: number;
  dietary: DietaryType;
  description: string;
  longDescription: string;
  ingredients: string[];
  allergens: string[];
  prepTime: string;
  calories: number;
  featured: boolean;
  bestSeller: boolean;
  available: boolean;
  imageUrl?: string;
  illustrationStyle: string;
  pairingNote: string;
  customizations: ProductCustomization[];
  unitsSoldDemo: number;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  quantity: number;
  selectedCustomization?: ProductCustomization;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minSubtotal: number;
  description: string;
}

export type OrderStatus = 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  customizationLabel?: string;
  category: CategoryName;
}

export interface Order {
  id: string;
  createdAt: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryWindow: string;
  paymentMethod: string;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  notes?: string;
  isDemoSample?: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  dietaryPreference: 'All' | 'Veg' | 'Non-Veg';
  role: 'customer' | 'admin';
  tier: 'Connoisseur' | 'Reserve' | 'Founding';
  joinedAt: string;
  totalSpentDemo: number;
  ordersCountDemo: number;
  isDemoSample?: boolean;
}

export interface TastingNote {
  id: string;
  guestLabel: string;
  city: string;
  dishName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ChefProfile {
  id: string;
  name: string;
  role: string;
  monogram: string;
  specialty: string;
  bio: string;
  experience: string;
}
