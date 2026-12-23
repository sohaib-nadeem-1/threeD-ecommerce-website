"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAddToCart } from "@/hooks/useAddToCart";
import type { Product } from "@/types";

export function AddToCartButton({
  product,
  colorId,
  quantity,
  size,
  className,
}: {
  product: Product;
  colorId?: string;
  quantity?: number;
  size?: "md" | "lg";
  className?: string;
}) {
  const addToCart = useAddToCart();
  const soldOut = product.stock === "out-of-stock";
  return (
    <Button size={size} className={className} disabled={soldOut} onClick={() => addToCart(product, colorId, quantity)}>
      <ShoppingBag className="size-4" aria-hidden />
      {soldOut ? "Out of stock" : "Add to cart"}
    </Button>
  );
}
