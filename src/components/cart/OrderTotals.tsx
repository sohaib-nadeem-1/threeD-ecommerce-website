import type { Totals } from "@/types";
import { formatPrice } from "@/lib/utils";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-mute">{label}</dt>
      <dd className="text-white">{value}</dd>
    </div>
  );
}

export function OrderTotals({ totals }: { totals: Totals }) {
  return (
    <dl className="flex flex-col gap-2.5 text-[15px]">
      <Row label="Subtotal" value={formatPrice(totals.subtotal)} />
      {totals.discount > 0 && <Row label="Discount" value={`−${formatPrice(totals.discount)}`} />}
      <Row label="Shipping" value={totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)} />
      <div className="mt-2 flex items-baseline justify-between border-t border-white/15 pt-4">
        <dt className="font-semibold text-white">Total</dt>
        <dd className="type-wide text-2xl font-semibold text-white" data-testid="total">
          {formatPrice(totals.total)}
        </dd>
      </div>
    </dl>
  );
}
