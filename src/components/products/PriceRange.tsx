import { PRICE_CEILING } from "@/hooks/useShopFilters";
import { formatPrice } from "@/lib/utils";

const STEP = 50;

export function PriceRange({
  min,
  max,
  onChange,
}: {
  min: number;
  max: number;
  onChange: (range: { min?: number; max?: number }) => void;
}) {
  const input = "range-input absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between text-sm text-white">
        <span>{formatPrice(min)}</span>
        <span>{formatPrice(max)}</span>
      </div>
      <div className="relative h-6">
        <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/15" />
        <div
          className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-volt"
          style={{ left: `${(min / PRICE_CEILING) * 100}%`, right: `${100 - (max / PRICE_CEILING) * 100}%` }}
        />
        <input
          type="range"
          aria-label="Lowest price"
          min={0}
          max={PRICE_CEILING}
          step={STEP}
          value={min}
          onChange={(event) => onChange({ min: Math.min(Number(event.target.value), max - STEP) })}
          className={input}
        />
        <input
          type="range"
          aria-label="Highest price"
          min={0}
          max={PRICE_CEILING}
          step={STEP}
          value={max}
          onChange={(event) => onChange({ max: Math.max(Number(event.target.value), min + STEP) })}
          className={input}
        />
      </div>
    </div>
  );
}
