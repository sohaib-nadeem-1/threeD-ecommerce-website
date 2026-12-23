import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { searchProducts } from "@/lib/search";
import type { CategoryId, Product } from "@/types";

export type SortKey = "popular" | "price-asc" | "price-desc" | "rating";
export type ViewMode = "grid" | "list";

export interface ShopFilters {
  query: string;
  category: CategoryId | null;
  min: number;
  max: number;
  sort: SortKey;
  view: ViewMode;
}

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "rating", label: "Highest rated" },
];

export const PRICE_CEILING = Math.ceil(Math.max(...products.map((p) => p.price)) / 100) * 100;

const defaults: ShopFilters = {
  query: "",
  category: null,
  min: 0,
  max: PRICE_CEILING,
  sort: "popular",
  view: "grid",
};

const priceParam = (value: string | null, fallback: number) => {
  const number = Number(value);
  return value !== null && Number.isFinite(number)
    ? Math.min(PRICE_CEILING, Math.max(0, number))
    : fallback;
};

function parse(params: URLSearchParams): ShopFilters {
  const category = categories.find((entry) => entry.id === params.get("category"));
  const sort = sortOptions.find((entry) => entry.value === params.get("sort"));
  return {
    query: params.get("q") ?? "",
    category: category?.id ?? null,
    min: priceParam(params.get("min"), 0),
    max: priceParam(params.get("max"), PRICE_CEILING),
    sort: sort?.value ?? defaults.sort,
    view: params.get("view") === "list" ? "list" : "grid",
  };
}

function serialise(filters: ShopFilters) {
  const params = new URLSearchParams();
  if (filters.query.trim()) params.set("q", filters.query.trim());
  if (filters.category) params.set("category", filters.category);
  if (filters.min > 0) params.set("min", String(filters.min));
  if (filters.max < PRICE_CEILING) params.set("max", String(filters.max));
  if (filters.sort !== defaults.sort) params.set("sort", filters.sort);
  if (filters.view !== defaults.view) params.set("view", filters.view);
  return params.toString();
}

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
};

/** Filter state, mirrored to the URL so any view can be linked or refreshed. */
export function useShopFilters() {
  const params = useSearchParams();
  const url = params.toString();
  const [filters, setFilters] = useState(() => parse(params));
  const [syncedUrl, setSyncedUrl] = useState(url);

  // The URL changed without us (a menu link, back button): adopt it.
  if (url !== syncedUrl) {
    setSyncedUrl(url);
    setFilters(parse(params));
  }

  useEffect(() => {
    const next = serialise(filters);
    if (next === serialise(parse(new URLSearchParams(url)))) return;
    const timer = window.setTimeout(() => {
      setSyncedUrl(next);
      window.history.replaceState(null, "", next ? `?${next}` : window.location.pathname);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [filters, url]);

  const results = useMemo(
    () =>
      searchProducts(filters.query)
        .filter(
          (product) =>
            (!filters.category || product.category === filters.category) &&
            product.price >= filters.min &&
            product.price <= filters.max,
        )
        .sort(comparators[filters.sort]),
    [filters],
  );

  const update = (patch: Partial<ShopFilters>) => setFilters((old) => ({ ...old, ...patch }));
  const reset = () => setFilters((old) => ({ ...defaults, view: old.view, sort: old.sort }));
  const isFiltered =
    Boolean(filters.query.trim() || filters.category) || filters.min > 0 || filters.max < PRICE_CEILING;

  return { filters, results, update, reset, isFiltered };
}
