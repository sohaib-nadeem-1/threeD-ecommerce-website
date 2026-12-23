import { ProductImage } from "@/components/ui/ProductImage";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import type { CartLine } from "@/types";

/** Read-only product list for the checkout summary and the confirmation page. */
export function OrderLines({ lines }: { lines: CartLine[] }) {
  return (
    <ul className="flex flex-col">
      {lines.map((line) => {
        const product = getProductById(line.productId);
        if (!product) return null;
        const color = product.colors.find((entry) => entry.id === line.colorId);
        return (
          <li key={`${line.productId}-${line.colorId}`} className="flex items-center gap-4 border-b border-white/10 py-3">
            <span className="stage relative size-16 shrink-0 overflow-hidden rounded-[4px]">
              <ProductImage product={product} colorId={line.colorId} sizes="64px" decorative />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-semibold text-white">{product.name}</span>
              <span className="text-sm text-mute">
                {color?.name}, quantity {line.quantity}
              </span>
            </span>
            <span className="text-white">{formatPrice(product.price * line.quantity)}</span>
          </li>
        );
      })}
    </ul>
  );
}
