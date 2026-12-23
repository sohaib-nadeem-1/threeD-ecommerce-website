"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { discountCodes } from "@/data/commerce";
import { findDiscount, getSubtotal, validatePromo } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/store/cart";

export function PromoForm() {
  const { lines, promoCode, setPromo } = useCart();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const applied = findDiscount(promoCode);
  const subtotal = getSubtotal(lines);

  const apply = () => {
    const problem = validatePromo(value, subtotal);
    setError(problem);
    if (problem) return;
    setPromo(value.trim().toUpperCase());
    setValue("");
  };

  if (applied) {
    const short = subtotal < applied.minSubtotal;
    return (
      <div className="flex items-center justify-between gap-3 rounded-[3px] border border-volt/50 bg-volt/10 py-2 pr-2 pl-4 text-sm">
        <span>
          <strong className="text-white">{applied.code}</strong>{" "}
          {short ? `needs ${formatPrice(applied.minSubtotal)} in your bag` : applied.label}
        </span>
        <button type="button" onClick={() => setPromo(null)} aria-label={`Remove code ${applied.code}`} className="flex size-9 items-center justify-center rounded-full text-white hover:bg-white/10">
          <X className="size-4" />
        </button>
      </div>
    );
  }

  return (
    // Not a <form>: this also renders inside the checkout form.
    <div role="group" aria-label="Discount code" className="flex flex-col gap-2">
      <div className="flex rounded-[3px] border border-white/15 focus-within:border-volt">
        <input
          aria-label="Discount code"
          aria-invalid={Boolean(error)}
          aria-describedby="promo-help"
          placeholder="Discount code"
          value={value}
          autoComplete="off"
          onChange={(event) => {
            setValue(event.target.value);
            setError(null);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            apply();
          }}
          className="h-12 min-w-0 flex-1 bg-transparent px-4 text-white uppercase placeholder:normal-case placeholder:text-[#6f7685] focus:outline-none"
        />
        <button type="button" onClick={apply} className="px-5 text-sm font-semibold text-white hover:bg-white/10">
          Apply
        </button>
      </div>
      <p id="promo-help" role={error ? "alert" : undefined} className={error ? "text-sm text-alert" : "text-sm text-mute"}>
        {error ?? `Demo codes: ${discountCodes.map((entry) => entry.code).join(", ")}`}
      </p>
    </div>
  );
}
