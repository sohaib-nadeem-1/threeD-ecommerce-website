import { useMemo } from "react";
import { calculateTotals } from "@/lib/pricing";
import { useCart } from "@/store/cart";
import type { ShippingMethodId } from "@/types";

export function useCartSummary(method: ShippingMethodId = "standard") {
  const lines = useCart((state) => state.lines);
  const promoCode = useCart((state) => state.promoCode);
  const totals = useMemo(() => calculateTotals(lines, promoCode, method), [lines, promoCode, method]);
  return { lines, promoCode, totals };
}
