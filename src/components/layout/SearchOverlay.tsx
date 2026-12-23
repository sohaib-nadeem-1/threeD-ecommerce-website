"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ProductImage } from "@/components/ui/ProductImage";
import { getCategory } from "@/data/categories";
import { bestSellers } from "@/data/products";
import { useOverlay } from "@/hooks/useOverlay";
import { searchProducts } from "@/lib/search";
import { formatPrice } from "@/lib/utils";
import { useUi } from "@/store/ui";

const ease = [0.16, 1, 0.3, 1] as const;
const suggestions = ["Headphones", "Titanium", "OLED", "Hall-effect", "Watch", "Camera"];
const MAX_RESULTS = 6;

function SearchPanel() {
  const close = useUi((state) => state.close);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const typed = query.trim();
  const matches = typed ? searchProducts(typed) : [];
  const shown = typed ? matches.slice(0, MAX_RESULTS) : bestSellers.slice(0, 4);

  return (
    <div className="shell flex flex-col gap-8 pt-6 pb-12 md:pt-10">
      <form
        role="search"
        className="flex items-center gap-4 border-b border-white/25 focus-within:border-volt"
        onSubmit={(event) => {
          event.preventDefault();
          close();
          router.push(typed ? `/shop?q=${encodeURIComponent(typed)}` : "/shop");
        }}
      >
        <input
          data-autofocus
          type="search"
          aria-label="Search products"
          placeholder="What are you looking for?"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="type-wide min-w-0 flex-1 bg-transparent py-5 text-[clamp(1.4rem,4vw,3.25rem)] font-semibold text-white placeholder:text-[#646b7a] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="button" onClick={close} aria-label="Close search" className="flex size-12 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10">
          <X className="size-6" />
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-sm text-mute">Try</span>
        {suggestions.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => setQuery(term)}
            className="rounded-[3px] border border-white/15 px-3.5 py-2 text-sm text-silver transition-colors hover:border-white/50 hover:text-white"
          >
            {term}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {typed && matches.length === 0 ? (
          <div className="flex flex-col items-start gap-3 py-6">
            <p className="type-title text-2xl text-white md:text-3xl">Nothing matches “{typed}”</p>
            <p className="text-mute">Check the spelling, or search by category or material instead.</p>
          </div>
        ) : (
          <>
            <p className="mb-3 text-sm text-mute">
              {typed ? `${matches.length} ${matches.length === 1 ? "product" : "products"}` : "Popular right now"}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {shown.map((product, i) => (
                <motion.li
                  key={product.id}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  className="w-full md:w-[calc(50%-0.75rem)]"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={close}
                    className="group flex items-center gap-4 border-b border-white/10 py-3"
                  >
                    <span className="relative size-20 shrink-0">
                      <ProductImage product={product} sizes="80px" decorative className="transition-transform duration-500 ease-lux group-hover:scale-115" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-semibold text-white">{product.name}</span>
                      <span className="text-sm text-mute">{getCategory(product.category).name}</span>
                    </span>
                    <span className="text-white">{formatPrice(product.price)}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            {matches.length > MAX_RESULTS && (
              <Link href={`/shop?q=${encodeURIComponent(typed)}`} onClick={close} className="seam mt-6 inline-block py-2 font-semibold text-white">
                See all {matches.length} results
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function SearchOverlay() {
  const visible = useUi((state) => state.overlay === "search");
  const close = useUi((state) => state.close);
  const ref = useRef<HTMLDivElement>(null);
  useOverlay(visible, ref);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div key="search" className="fixed inset-0 z-[60]" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
          <motion.div
            aria-hidden
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/70"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-x-0 top-0 max-h-dvh overflow-y-auto border-b border-white/10 bg-graphite"
          >
            <SearchPanel />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
