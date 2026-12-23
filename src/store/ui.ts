import { create } from "zustand";

type Overlay = "cart" | "search" | "menu" | null;

interface UiState {
  /** Only one overlay can be open at a time. */
  overlay: Overlay;
  open: (overlay: Exclude<Overlay, null>) => void;
  close: () => void;
}

export const useUi = create<UiState>()((set) => ({
  overlay: null,
  open: (overlay) => set({ overlay }),
  close: () => set({ overlay: null }),
}));
