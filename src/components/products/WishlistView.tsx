"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProductById } from "@/data/products";
import { useHydrated } from "@/hooks/useHydrated";
import { useWishlist } from "@/store/wishlist";
import { ProductCard } from "./ProductCard";

export function WishlistView() {
  const hydrated = useHydrated();
  const ids = useWishlist((state) => state.ids);
  if (!hydrated) return <div className="shell min-h-[50vh]" aria-busy="true" />;

  const saved = ids.map(getProductById).filter((product) => product !== undefined);
  if (saved.length === 0) {
    return (
      <div className="shell pb-24">
        <EmptyState
          title="Nothing saved yet"
          body="Tap the heart on any product to keep it here. Your list is stored on this device."
          action={<ButtonLink href="/shop" size="lg">Find something to save</ButtonLink>}
        />
      </div>
    );
  }

  return (
    <ul className="shell flex flex-wrap gap-x-5 gap-y-12 pb-28">
      <AnimatePresence mode="popLayout" initial={false}>
        {saved.map((product) => (
          <motion.li
            key={product.id}
            layout="position"
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.8334rem)]"
          >
            <ProductCard product={product} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
