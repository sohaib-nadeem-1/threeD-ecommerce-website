import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import type { Product } from "@/types";
import { AddToCartButton } from "./AddToCartButton";
import { StockLabel } from "./StockLabel";
import { WishlistButton } from "./WishlistButton";

/** List view: one product per line with room for the description. */
export function ProductRow({ product }: { product: Product }) {
  return (
    <article data-testid="product-card" className="group flex flex-col gap-5 border-b border-white/10 py-6 sm:flex-row sm:items-center md:gap-8">
      <Link href={`/product/${product.slug}`} aria-hidden tabIndex={-1} className="stage relative aspect-square w-full shrink-0 overflow-hidden rounded-[4px] sm:w-44 lg:w-56">
        <ProductImage product={product} sizes="(max-width: 640px) 90vw, 224px" decorative className="p-3 transition-transform duration-700 ease-lux group-hover:scale-108" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <h3 className="type-title text-2xl lg:text-3xl">
          <Link href={`/product/${product.slug}`} className="hover:underline">{product.name}</Link>
        </h3>
        <p className="max-w-xl text-silver">{product.tagline}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <Rating value={product.rating} count={product.reviewCount} />
          <StockLabel stock={product.stock} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end">
        <Price product={product} />
        <div className="flex items-center gap-2">
          <WishlistButton product={product} className="border border-white/15" />
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
