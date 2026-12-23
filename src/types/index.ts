export type CategoryId =
  | "smartphones"
  | "laptops"
  | "audio"
  | "wearables"
  | "gaming"
  | "cameras"
  | "speakers"
  | "tablets";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  /** Extra words people search for. */
  keywords: string[];
  /** Product whose photo represents the category. */
  heroSlug: string;
}

/** Which procedural 3D model draws this product. */
export type ModelKind =
  | "phone"
  | "fold"
  | "laptop"
  | "overEar"
  | "buds"
  | "watchRound"
  | "watchSquare"
  | "keyboard"
  | "mouse"
  | "controller"
  | "camera"
  | "compact"
  | "column"
  | "orb"
  | "tablet";

export interface ProductColor {
  id: string;
  name: string;
  /** Swatch colour, also used for the body of the 3D model. */
  hex: string;
  /** Secondary colour: frame, trim, strap or keys. */
  trim: string;
}

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface Spec {
  label: string;
  value: string;
}

export interface Highlight {
  title: string;
  body: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategoryId;
  model: ModelKind;
  /** Model variation, e.g. two cameras instead of three. */
  variant?: "standard" | "alt";
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  /** Units sold, used for the popularity sort. */
  popularity: number;
  stock: StockStatus;
  colors: ProductColor[];
  specs: Spec[];
  highlights: Highlight[];
}

export interface CartLine {
  productId: string;
  colorId: string;
  quantity: number;
}

export interface DiscountCode {
  code: string;
  label: string;
  type: "percent" | "fixed" | "shipping";
  value: number;
  minSubtotal: number;
}

export type ShippingMethodId = "standard" | "express";
export type PaymentMethodId = "card" | "cod" | "bank" | "wallet";

export interface Totals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  address: string;
  postalCode: string;
}

/** Saved after a demo checkout. Card fields are deliberately absent. */
export interface Order {
  id: string;
  placedAt: string;
  lines: CartLine[];
  customer: CustomerDetails;
  shippingMethod: ShippingMethodId;
  paymentMethod: PaymentMethodId;
  promoCode: string | null;
  totals: Totals;
}
