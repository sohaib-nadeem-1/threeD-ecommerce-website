"use client";

import { useRef } from "react";
import { ProductImage } from "@/components/ui/ProductImage";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn, type ImageView } from "@/lib/utils";
import type { Product } from "@/types";

/** Product photo that drifts against its frame while scrolling past. */
export function ParallaxImage({ product, view, colorId, className }: { product: Product; view: ImageView; colorId?: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".parallax-inner",
        { yPercent: -9, scale: 1.12 },
        { yPercent: 9, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } },
      );
    },
    { scope: root },
  );
  return (
    <div ref={root} className={cn("stage relative overflow-hidden rounded-[4px]", className)}>
      <div className="parallax-inner absolute inset-0">
        <ProductImage product={product} view={view} colorId={colorId} sizes="(max-width: 1024px) 95vw, 55vw" />
      </div>
    </div>
  );
}
