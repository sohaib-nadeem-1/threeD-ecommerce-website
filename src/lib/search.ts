import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import type { Product } from "@/types";

const normalise = (text: string) => text.toLowerCase().normalize("NFKD").trim();

function score(product: Product, term: string): number {
  const name = normalise(product.name);
  if (name.startsWith(term)) return 5;
  if (name.split(" ").some((word) => word.startsWith(term))) return 4;
  const category = getCategory(product.category);
  if ([category.name, ...category.keywords].some((word) => normalise(word).includes(term))) return 3;
  if (name.includes(term)) return 2;
  const rest = [product.tagline, product.description, ...product.specs.map((spec) => spec.value)];
  return normalise(rest.join(" ")).includes(term) ? 1 : 0;
}

/** Every word must match somewhere. Best matches first, then popularity. */
export function searchProducts(query: string, pool: Product[] = products): Product[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return pool;
  return pool
    .map((product) => {
      const scores = terms.map((term) => score(product, term));
      return { product, total: scores.includes(0) ? 0 : scores.reduce((a, b) => a + b, 0) };
    })
    .filter((entry) => entry.total > 0)
    .sort((a, b) => b.total - a.total || b.product.popularity - a.product.popularity)
    .map((entry) => entry.product);
}
