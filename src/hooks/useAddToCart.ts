import { useCallback } from "react";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import type { Product } from "@/types";

/** Adds a product and opens the bag so the result is visible. */
export function useAddToCart() {
  const add = useCart((state) => state.add);
  const open = useUi((state) => state.open);
  return useCallback(
    (product: Product, colorId = product.colors[0].id, quantity = 1) => {
      if (product.stock === "out-of-stock") return;
      add(product.id, colorId, quantity);
      open("cart");
    },
    [add, open],
  );
}
