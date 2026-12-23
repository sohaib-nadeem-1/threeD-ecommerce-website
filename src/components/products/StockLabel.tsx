import type { StockStatus } from "@/types";
import { cn } from "@/lib/utils";

const copy: Record<StockStatus, { text: string; dot: string }> = {
  "in-stock": { text: "In stock, ships tomorrow", dot: "bg-volt" },
  "low-stock": { text: "Only a few left", dot: "bg-violet" },
  "out-of-stock": { text: "Out of stock", dot: "bg-mute" },
};

export function StockLabel({ stock }: { stock: StockStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-silver">
      <span aria-hidden className={cn("size-2 rounded-full", copy[stock].dot)} />
      {copy[stock].text}
    </span>
  );
}
