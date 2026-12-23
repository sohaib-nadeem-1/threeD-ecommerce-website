import type { Product } from "@/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";

export function Price({
  product,
  size = "md",
  showSaving = false,
}: {
  product: Product;
  size?: "md" | "lg";
  showSaving?: boolean;
}) {
  const reduced = product.originalPrice > product.price;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2.5">
      <span className={cn("font-semibold text-white", size === "lg" ? "type-wide text-3xl" : "text-base")}>
        {formatPrice(product.price)}
      </span>
      {reduced && (
        <s className={cn("text-mute", size === "lg" ? "text-lg" : "text-sm")}>
          <span className="sr-only">Was </span>
          {formatPrice(product.originalPrice)}
        </s>
      )}
      {reduced && showSaving && (
        <span className="text-sm font-semibold text-[#8fb2ff]">Save {discountPercent(product)}%</span>
      )}
    </span>
  );
}
