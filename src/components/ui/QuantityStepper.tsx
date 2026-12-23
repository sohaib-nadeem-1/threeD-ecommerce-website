import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/data/commerce";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  size?: "sm" | "md";
}) {
  const button = cn(
    "flex items-center justify-center text-silver transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent",
    size === "sm" ? "size-9" : "size-14",
  );
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-[3px] border border-white/20">
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        <Minus className="size-4" />
      </button>
      <span aria-live="polite" className="w-8 text-center text-sm font-semibold text-white">
        {value}
      </span>
      <button type="button" className={button} disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
