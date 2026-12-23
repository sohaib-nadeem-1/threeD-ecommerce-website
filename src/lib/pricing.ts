import {
  FREE_SHIPPING_THRESHOLD,
  discountCodes,
  shippingMethods,
} from "@/data/commerce";
import { getProductById } from "@/data/products";
import type { CartLine, DiscountCode, ShippingMethodId, Totals } from "@/types";
import { formatPrice } from "./utils";

export const findDiscount = (code: string | null): DiscountCode | undefined =>
  discountCodes.find((entry) => entry.code === code?.trim().toUpperCase());

export const getSubtotal = (lines: CartLine[]) =>
  lines.reduce(
    (sum, line) => sum + (getProductById(line.productId)?.price ?? 0) * line.quantity,
    0,
  );

export function getShippingPrice(
  method: ShippingMethodId,
  subtotal: number,
  discount?: DiscountCode,
) {
  if (subtotal === 0 || discount?.type === "shipping") return 0;
  if (method === "standard" && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return shippingMethods[method].price;
}

const roundCents = (value: number) => Math.round(value * 100) / 100;

export function calculateTotals(
  lines: CartLine[],
  promoCode: string | null,
  method: ShippingMethodId = "standard",
): Totals {
  const subtotal = getSubtotal(lines);
  const found = findDiscount(promoCode);
  // A saved code stops applying if the cart later drops below its minimum.
  const discount = found && subtotal >= found.minSubtotal ? found : undefined;

  let saving = 0;
  if (discount?.type === "percent") saving = (subtotal * discount.value) / 100;
  if (discount?.type === "fixed") saving = Math.min(discount.value, subtotal);
  saving = roundCents(saving);

  const shipping = getShippingPrice(method, subtotal, discount);
  return {
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal,
    discount: saving,
    shipping,
    total: roundCents(subtotal - saving + shipping),
  };
}

/** Returns an error message, or null when the code can be used. */
export function validatePromo(code: string, subtotal: number): string | null {
  if (!code.trim()) return "Enter a code first.";
  const discount = findDiscount(code);
  if (!discount) return "That code isn't recognised. Check the spelling and try again.";
  if (subtotal < discount.minSubtotal)
    return `${discount.code} needs a subtotal of ${formatPrice(discount.minSubtotal)} or more.`;
  return null;
}
