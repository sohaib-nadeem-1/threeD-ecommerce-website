import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MAX_QUANTITY } from "@/data/commerce";
import { getProductById } from "@/data/products";
import { clamp } from "@/lib/utils";
import type { CartLine } from "@/types";

interface CartState {
  lines: CartLine[];
  promoCode: string | null;
  add: (productId: string, colorId: string, quantity?: number) => void;
  remove: (productId: string, colorId: string) => void;
  setQuantity: (productId: string, colorId: string, quantity: number) => void;
  setPromo: (code: string | null) => void;
  clear: () => void;
}

const matches = (line: CartLine, productId: string, colorId: string) =>
  line.productId === productId && line.colorId === colorId;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      promoCode: null,
      add: (productId, colorId, quantity = 1) =>
        set(({ lines }) => {
          const existing = lines.find((line) => matches(line, productId, colorId));
          if (!existing) return { lines: [...lines, { productId, colorId, quantity }] };
          return {
            lines: lines.map((line) =>
              line === existing
                ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + quantity) }
                : line,
            ),
          };
        }),
      remove: (productId, colorId) =>
        set(({ lines }) => ({
          lines: lines.filter((line) => !matches(line, productId, colorId)),
        })),
      setQuantity: (productId, colorId, quantity) =>
        set(({ lines }) => ({
          lines: lines.map((line) =>
            matches(line, productId, colorId)
              ? { ...line, quantity: clamp(quantity, 1, MAX_QUANTITY) }
              : line,
          ),
        })),
      setPromo: (promoCode) => set({ promoCode }),
      clear: () => set({ lines: [], promoCode: null }),
    }),
    {
      name: "nexora-cart",
      version: 1,
      partialize: ({ lines, promoCode }) => ({ lines, promoCode }),
      // Drop saved lines whose product has since left the catalogue.
      merge: (saved, current) => {
        const stored = (saved ?? {}) as Partial<CartState>;
        return {
          ...current,
          promoCode: stored.promoCode ?? null,
          lines: (stored.lines ?? []).filter((line) => getProductById(line.productId)),
        };
      },
    },
  ),
);
