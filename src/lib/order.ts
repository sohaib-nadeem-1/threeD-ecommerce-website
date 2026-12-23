import { shippingMethods } from "@/data/commerce";
import type { ShippingMethodId } from "@/types";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Mock ID such as NX-7K2M-Q9TD. Letters that look like digits are left out. */
export function createOrderId() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const code = Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
  return `NX-${code.slice(0, 4)}-${code.slice(4)}`;
}

const dayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });

export function deliveryWindow(placedAt: string, method: ShippingMethodId) {
  return shippingMethods[method].days
    .map((days) => {
      const date = new Date(placedAt);
      date.setDate(date.getDate() + days);
      return dayFormat.format(date);
    })
    .join(" to ");
}
