import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order } from "@/types";

interface OrderState {
  lastOrder: Order | null;
  setLastOrder: (order: Order) => void;
}

export const useOrder = create<OrderState>()(
  persist(
    (set) => ({
      lastOrder: null,
      setLastOrder: (lastOrder) => set({ lastOrder }),
    }),
    { name: "nexora-last-order", version: 1 },
  ),
);
