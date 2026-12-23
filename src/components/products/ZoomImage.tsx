"use client";

import { useState, type PointerEvent } from "react";
import { ProductImage } from "@/components/ui/ProductImage";
import type { ImageView } from "@/lib/utils";
import type { Product } from "@/types";

/** Hover to zoom with a mouse, tap to toggle on touch. */
export function ZoomImage({ product, view, colorId }: { product: Product; view: ImageView; colorId: string }) {
  const [origin, setOrigin] = useState("50% 50%");
  const [zoomed, setZoomed] = useState(false);

  const track = (event: PointerEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setOrigin(
      `${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`,
    );
  };

  return (
    <button
      type="button"
      aria-label={zoomed ? "Zoom out" : "Zoom in"}
      onPointerMove={track}
      onPointerEnter={(event) => event.pointerType === "mouse" && setZoomed(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setZoomed(false)}
      onClick={() => setZoomed((value) => !value)}
      className="absolute inset-0 cursor-zoom-in overflow-hidden"
    >
      <span
        className="absolute inset-0 transition-transform duration-500 ease-lux"
        style={{ transformOrigin: origin, transform: zoomed ? "scale(2)" : "scale(1)" }}
      >
        <ProductImage product={product} view={view} colorId={colorId} priority sizes="(max-width: 1024px) 180vw, 110vw" className={view === 4 ? undefined : "p-[4%]"} />
      </span>
    </button>
  );
}
