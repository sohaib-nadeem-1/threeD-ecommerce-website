import type { CSSProperties } from "react";
import { ProductImage } from "@/components/ui/ProductImage";
import type { Product } from "@/types";

/** The same ring built from photos and CSS transforms, driven by --angle. */
export function CarouselFallback({ products }: { products: Product[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden perspective-[1300px]">
      <div className="absolute inset-0 bg-[radial-gradient(45%_60%_at_30%_40%,rgb(46_107_255/.2),transparent),radial-gradient(45%_60%_at_70%_45%,rgb(139_69_255/.18),transparent)]" />
      <div className="absolute inset-0 -translate-y-[4%] transform-3d">
        {products.map((product, i) => (
          <div
            key={product.id}
            className="ring-item"
            style={{ "--slot": `${(i / products.length) * 360}deg` } as CSSProperties}
          >
            <ProductImage product={product} sizes="460px" decorative />
          </div>
        ))}
      </div>
    </div>
  );
}
