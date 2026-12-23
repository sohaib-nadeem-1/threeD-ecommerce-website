import { getRelatedProducts } from "@/data/products";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

export function RelatedProducts({ product }: { product: Product }) {
  return (
    <section aria-labelledby="related" className="shell border-t border-line py-16 md:py-24">
      <h2 id="related" className="type-title mb-10 text-4xl md:text-5xl">You may also like</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-10">
        {getRelatedProducts(product).map((related) => (
          <li key={related.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
            <ProductCard product={related} />
          </li>
        ))}
      </ul>
    </section>
  );
}
