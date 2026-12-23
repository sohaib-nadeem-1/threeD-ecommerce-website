"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Rating } from "@/components/ui/Rating";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import type { Product } from "@/types";
import { AddToCartButton } from "./AddToCartButton";
import { ProductGallery } from "./ProductGallery";
import { StockLabel } from "./StockLabel";
import { WishlistButton } from "./WishlistButton";

/** Top of the product page. Colour is shared between the gallery and the buy box. */
export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const add = useCart((state) => state.add);
  const [color, setColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const soldOut = product.stock === "out-of-stock";

  const buyNow = () => {
    add(product.id, color.id, quantity);
    router.push("/checkout");
  };

  return (
    <section className="shell flex flex-col gap-10 pt-24 pb-20 md:pt-28 lg:flex-row lg:gap-16">
      <div className="min-w-0 lg:w-[58%]">
        <ProductGallery product={product} color={color} />
      </div>

      <div className="flex flex-1 flex-col justify-center gap-7 lg:pb-24">
        <div className="flex flex-col gap-4">
          <h1 className="type-title text-[clamp(2.6rem,4.6vw,4.75rem)]">{product.name}</h1>
          <p className="text-lg text-silver">{product.tagline}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Rating value={product.rating} count={product.reviewCount} />
            <StockLabel stock={product.stock} />
          </div>
        </div>

        <Price product={product} size="lg" showSaving />

        <fieldset>
          <legend className="mb-3 text-sm text-mute">
            Colour: <span className="font-semibold text-white">{color.name}</span>
          </legend>
          <div className="flex gap-3">
            {product.colors.map((option) => (
              <label key={option.id} className="relative">
                <input
                  type="radio"
                  name="color"
                  value={option.id}
                  checked={option.id === color.id}
                  onChange={() => setColor(option)}
                  className="peer absolute inset-0 cursor-pointer appearance-none rounded-full"
                />
                <span className="sr-only">{option.name}</span>
                <span
                  aria-hidden
                  className={cn("pointer-events-none block size-11 rounded-full border border-white/25 outline-2 outline-offset-4 transition-[outline-color] peer-focus-visible:outline-volt", option.id === color.id ? "outline-white" : "outline-transparent")}
                  style={{ background: `linear-gradient(135deg, ${option.trim}, ${option.hex} 55%)` }}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-3">
          <div className="flex gap-3">
            <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} />
            <AddToCartButton product={product} colorId={color.id} quantity={quantity} size="lg" className="flex-1" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="lg" className="flex-1" disabled={soldOut} onClick={buyNow}>
              Buy now
            </Button>
            <WishlistButton product={product} className="size-14 border border-white/25" />
          </div>
          {soldOut && <p className="text-sm text-mute">Save it to your wishlist to find it again when it returns.</p>}
        </div>

        <p className="border-t border-white/10 pt-6 leading-relaxed text-silver">{product.description}</p>
      </div>
    </section>
  );
}
