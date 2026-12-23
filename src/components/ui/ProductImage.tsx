import Image from "next/image";
import type { Product } from "@/types";
import { cn, productImage, type ImageView } from "@/lib/utils";

const VIEW_NAMES: Record<ImageView, string> = {
  1: "front three-quarter view",
  2: "second angle",
  3: "side profile",
  4: "close-up detail",
};

export function ProductImage({
  product,
  view = 1,
  colorId,
  sizes = "(max-width: 768px) 90vw, 33vw",
  className,
  priority,
  decorative,
}: {
  product: Product;
  view?: ImageView;
  colorId?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src={productImage(product, view, colorId)}
      alt={decorative ? "" : `${product.name}, ${VIEW_NAMES[view]}`}
      fill
      sizes={sizes}
      preload={priority}
      draggable={false}
      // Detail shots run to the edge of the frame, so they fill it.
      className={cn(view === 4 ? "object-cover" : "object-contain", "select-none", className)}
    />
  );
}
