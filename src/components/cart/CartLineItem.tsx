"use client";

import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { getProductById } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";
import { useCart } from "@/store/cart";
import type { CartLine } from "@/types";

export function CartLineItem({
  line,
  roomy = false,
  onNavigate,
}: {
  line: CartLine;
  roomy?: boolean;
  onNavigate?: () => void;
}) {
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const product = getProductById(line.productId);
  if (!product) return null;
  const color = product.colors.find((entry) => entry.id === line.colorId) ?? product.colors[0];

  return (
    <motion.li
      layout
      exit={{ opacity: 0, x: 60 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 border-b border-white/10 py-5 md:gap-6"
    >
      <Link
        href={`/product/${product.slug}`}
        onClick={onNavigate}
        className={cn("stage relative shrink-0 overflow-hidden rounded-[4px]", roomy ? "size-28 md:size-40" : "size-24")}
      >
        <ProductImage product={product} colorId={color.id} sizes="160px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${product.slug}`}
              onClick={onNavigate}
              className={cn("font-semibold text-white hover:underline", roomy && "text-lg md:text-2xl")}
            >
              {product.name}
            </Link>
            <p className="text-sm text-mute">{color.name}</p>
          </div>
          <span className="font-semibold text-white">
            {formatPrice(product.price * line.quantity)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <QuantityStepper
            size="sm"
            label={product.name}
            value={line.quantity}
            onChange={(quantity) => setQuantity(line.productId, line.colorId, quantity)}
          />
          <button
            type="button"
            onClick={() => remove(line.productId, line.colorId)}
            aria-label={`Remove ${product.name}`}
            className="flex size-10 items-center justify-center rounded-full text-mute transition-colors hover:bg-white/10 hover:text-white"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </motion.li>
  );
}
