import type { DiscountCode, PaymentMethodId, ShippingMethodId } from "@/types";

export const FREE_SHIPPING_THRESHOLD = 500;
export const MAX_QUANTITY = 10;

export const shippingMethods: Record<
  ShippingMethodId,
  { name: string; estimate: string; days: [number, number]; price: number }
> = {
  standard: { name: "Standard delivery", estimate: "4–6 days", days: [4, 6], price: 15 },
  express: { name: "Express delivery", estimate: "1–2 days", days: [1, 2], price: 29 },
};

export const discountCodes: DiscountCode[] = [
  { code: "NEXORA10", label: "10% off your order", type: "percent", value: 10, minSubtotal: 0 },
  { code: "FUTURE50", label: "$50 off orders over $400", type: "fixed", value: 50, minSubtotal: 400 },
  { code: "SHIPFREE", label: "Free delivery", type: "shipping", value: 0, minSubtotal: 0 },
];

export const paymentMethods: Record<PaymentMethodId, { name: string; note: string }> = {
  card: { name: "Credit or debit card", note: "Demo form, nothing is sent" },
  cod: { name: "Cash on delivery", note: "Pay the courier at your door" },
  bank: { name: "Bank transfer", note: "Demo, nothing to transfer" },
  wallet: { name: "Digital wallet", note: "Demo, no wallet is opened" },
};

export const countries = [
  "Australia", "Bangladesh", "Canada", "France", "Germany", "India", "Ireland", "Italy",
  "Japan", "Malaysia", "Netherlands", "New Zealand", "Pakistan", "Qatar", "Saudi Arabia",
  "Singapore", "South Africa", "Spain", "Sweden", "Turkey", "United Arab Emirates",
  "United Kingdom", "United States",
];
