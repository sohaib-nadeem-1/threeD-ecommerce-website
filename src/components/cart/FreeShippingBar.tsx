import { FREE_SHIPPING_THRESHOLD } from "@/data/commerce";
import { formatPrice } from "@/lib/utils";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING_THRESHOLD - subtotal;
  return (
    <div className="flex flex-col gap-2.5 text-sm">
      <p className="text-silver">
        {left > 0 ? `Add ${formatPrice(left)} more for free standard delivery` : "Standard delivery is free on this order"}
      </p>
      <div className="h-0.5 overflow-hidden bg-white/10">
        <div
          className="h-full origin-left bg-linear-to-r from-volt to-violet transition-transform duration-700 ease-lux"
          style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})` }}
        />
      </div>
    </div>
  );
}
