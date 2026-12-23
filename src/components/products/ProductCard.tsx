"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import { Tilt } from "@/components/ui/Tilt";
import { useAddToCart } from "@/hooks/useAddToCart";
import { cn, discountPercent } from "@/lib/utils";
import type { Product } from "@/types";
import { WishlistButton } from "./WishlistButton";

/** The link covers the photo; the two buttons sit above it as siblings. */
export function ProductCard({
  product,
  large = false,
  priority = false,
}: {
  product: Product;
  large?: boolean;
  /** Load the photo early. For cards that are on screen at first paint. */
  priority?: boolean;
}) {
  const addToCart = useAddToCart();
  const soldOut = product.stock === "out-of-stock";
  const sizes = large ? "(max-width: 1024px) 92vw, 46vw" : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 27vw";

  return (
    <article data-testid="product-card" className={cn("group flex flex-col gap-4", large && "lg:h-full")}>
      <Tilt max={large ? 5 : 8} className={cn(large && "lg:flex-1")}>
        <div className={cn("stage relative overflow-hidden rounded-[4px]", large ? "aspect-square lg:aspect-auto lg:h-full" : "aspect-square")}>
          <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0 z-10" />
          <ProductImage
            product={product}
            sizes={sizes}
            priority={priority}
            className="p-[6%] transition-[opacity,scale] duration-700 ease-lux group-hover:scale-95 group-hover:opacity-0"
          />
          <ProductImage
            product={product}
            view={2}
            sizes={sizes}
            decorative
            className="scale-105 p-[6%] opacity-0 transition-[opacity,scale] duration-700 ease-lux group-hover:scale-100 group-hover:opacity-100"
          />
          <span className="absolute top-4 left-4 text-sm font-semibold text-white">
            {soldOut ? "Out of stock" : `${discountPercent(product)}% off`}
          </span>
          <WishlistButton product={product} className="absolute top-2 right-2 z-20" />
          {!soldOut && (
            <button
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => addToCart(product)}
              className="absolute right-3 bottom-3 z-20 flex h-11 items-center gap-2 rounded-[3px] bg-white pr-4 pl-3 text-sm font-semibold text-ink transition-[opacity,translate,background-color] duration-500 ease-lux hover:bg-silver focus-visible:translate-y-0 focus-visible:opacity-100 pointer-fine:translate-y-3 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100"
            >
              <Plus className="size-4" aria-hidden />
              Quick add
            </button>
          )}
        </div>
      </Tilt>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className={cn("font-semibold", large ? "type-title text-3xl" : "text-lg leading-snug")}>
            <Link href={`/product/${product.slug}`} tabIndex={-1}>{product.name}</Link>
          </h3>
          <Price product={product} />
        </div>
        <span className="pt-1"><Rating value={product.rating} /></span>
      </div>
    </article>
  );
}
