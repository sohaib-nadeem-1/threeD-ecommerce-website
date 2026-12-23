"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/store/wishlist";
import type { Product } from "@/types";

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const hydrated = useHydrated();
  const saved = useWishlist((state) => state.ids.includes(product.id)) && hydrated;
  const toggle = useWishlist((state) => state.toggle);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.82 }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => toggle(product.id)}
      className={cn("flex items-center justify-center rounded-full bg-ink/60 text-white transition-colors hover:bg-white hover:text-ink", className ?? "", !className?.includes("size-") && "size-11")}
    >
      <Heart className={cn("size-[18px] transition-[fill]", saved && "fill-current")} />
    </motion.button>
  );
}
