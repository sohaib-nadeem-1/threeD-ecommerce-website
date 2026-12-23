import type { ProductColor } from "@/types";

export interface ModelProps {
  color: ProductColor;
  variant?: "standard" | "alt";
}
