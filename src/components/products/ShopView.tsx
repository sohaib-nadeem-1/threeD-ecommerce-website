"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCategory } from "@/data/categories";
import { sortOptions, useShopFilters, type SortKey, type ViewMode } from "@/hooks/useShopFilters";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ProductCard";
import { ProductRow } from "./ProductRow";
import { ShopFilterPanel } from "./ShopFilterPanel";

const views: { id: ViewMode; label: string; Icon: typeof List }[] = [
  { id: "grid", label: "Grid view", Icon: LayoutGrid },
  { id: "list", label: "List view", Icon: List },
];

export function ShopView() {
  const { filters, results, update, reset, isFiltered } = useShopFilters();
  const [panelOpen, setPanelOpen] = useState(false);
  const category = filters.category ? getCategory(filters.category) : null;

  return (
    <>
      <PageHeader key={category?.id ?? "all"} title={category?.name ?? "Shop"}>
        <p>{category?.description ?? "Eighteen products in eight categories. Every one designed under the same two lights."}</p>
      </PageHeader>

      <div className="shell flex flex-col gap-8 pb-28 lg:flex-row lg:gap-14">
        <aside aria-label="Filters" className="lg:w-60 lg:shrink-0">
          <Button
            variant="outline"
            className="w-full lg:hidden"
            aria-expanded={panelOpen}
            onClick={() => setPanelOpen((open) => !open)}
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            {panelOpen ? "Hide filters" : "Show filters"}
          </Button>
          <div className={cn("pt-7 lg:sticky lg:top-24 lg:block lg:pt-0", !panelOpen && "hidden")}>
            <ShopFilterPanel filters={filters} update={update} />
          </div>
        </aside>

        <section aria-label="Products" className="min-w-0 flex-1">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <p aria-live="polite" data-testid="result-count" className="text-mute">
              {results.length} {results.length === 1 ? "product" : "products"}
              {isFiltered && (
                <button type="button" onClick={reset} className="ml-4 text-white underline underline-offset-4">
                  Clear filters
                </button>
              )}
            </p>
            <div className="flex items-center gap-3">
              <select
                aria-label="Sort products"
                value={filters.sort}
                onChange={(event) => update({ sort: event.target.value as SortKey })}
                className="h-11 rounded-[3px] border border-white/15 bg-graphite px-3 text-sm text-white hover:border-white/40"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              <div role="group" aria-label="Layout" className="flex rounded-[3px] border border-white/15">
                {views.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    aria-pressed={filters.view === id}
                    onClick={() => update({ view: id })}
                    className={cn("flex size-11 items-center justify-center transition-colors", filters.view === id ? "bg-white text-ink" : "text-mute hover:text-white")}
                  >
                    <Icon className="size-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {results.length === 0 ? (
            <EmptyState
              title="No products match"
              body="Nothing fits that mix of search, category and price. Widen the price range or clear the filters to start again."
              action={<Button onClick={reset}>Clear filters</Button>}
            />
          ) : (
            <ul className={filters.view === "grid" ? "flex flex-wrap gap-x-5 gap-y-12" : "flex flex-col border-t border-white/10"}>
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((product, i) => (
                  <motion.li
                    key={`${filters.view}-${product.id}`}
                    layout="position"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className={filters.view === "grid" ? "w-full sm:w-[calc(50%-0.625rem)] xl:w-[calc(33.333%-0.8334rem)]" : "w-full"}
                  >
                    {filters.view === "grid" ? <ProductCard product={product} priority={i < 3} /> : <ProductRow product={product} />}
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
