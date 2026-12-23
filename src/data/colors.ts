import type { ProductColor } from "@/types";

/** Finishes shared across the range. */
export const finishes = {
  obsidian: { id: "obsidian", name: "Obsidian", hex: "#30333b", trim: "#8d929e" },
  silver: { id: "silver", name: "Silver", hex: "#c9ccd3", trim: "#e6e8ec" },
  volt: { id: "volt", name: "Volt Blue", hex: "#2a56cf", trim: "#7fa2ff" },
  violet: { id: "violet", name: "Violet", hex: "#5b35b8", trim: "#a98cf5" },
} satisfies Record<string, ProductColor>;
