import { Search } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { ShopFilters } from "@/hooks/useShopFilters";
import { cn } from "@/lib/utils";
import { PriceRange } from "./PriceRange";

const countFor = (id: string) => products.filter((product) => product.category === id).length;

export function ShopFilterPanel({
  filters,
  update,
}: {
  filters: ShopFilters;
  update: (patch: Partial<ShopFilters>) => void;
}) {
  const options = [{ id: null, name: "All products", count: products.length }, ...categories.map((c) => ({ id: c.id, name: c.name, count: countFor(c.id) }))];
  return (
    <div className="flex flex-col gap-9">
      <div className="flex items-center gap-3 border-b border-white/20 focus-within:border-volt">
        <Search className="size-4 text-mute" aria-hidden />
        <input
          type="search"
          aria-label="Search within the shop"
          placeholder="Search products"
          value={filters.query}
          onChange={(event) => update({ query: event.target.value })}
          className="h-12 min-w-0 flex-1 bg-transparent text-white placeholder:text-[#6f7685] focus:outline-none"
        />
      </div>
      <fieldset>
        <legend className="mb-3 font-semibold text-white">Category</legend>
        <div className="flex flex-col">
          {options.map((option) => {
            const active = filters.category === option.id;
            return (
              <button
                key={option.name}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: option.id })}
                className={cn("flex items-center justify-between py-2 text-left transition-[color,padding] duration-300", active ? "pl-3 font-semibold text-white shadow-[inset_2px_0_0_var(--color-volt)]" : "text-mute hover:text-white")}
              >
                {option.name}
                <span className="text-sm font-normal text-mute">{option.count}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-semibold text-white">Price</legend>
        <PriceRange min={filters.min} max={filters.max} onChange={update} />
      </fieldset>
    </div>
  );
}
