"use client";

import { AnimatePresence } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useHydrated } from "@/hooks/useHydrated";
import { CartLineItem } from "./CartLineItem";
import { FreeShippingBar } from "./FreeShippingBar";
import { OrderTotals } from "./OrderTotals";
import { PromoForm } from "./PromoForm";

export function CartView() {
  const hydrated = useHydrated();
  const { lines, totals } = useCartSummary();
  if (!hydrated) return <div className="shell min-h-[50vh]" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="shell pb-24">
        <EmptyState
          title="Nothing in here yet"
          body="Add a product and it will stay in your bag on this device until you check out or remove it."
          action={<ButtonLink href="/shop" size="lg">Browse the shop</ButtonLink>}
        />
      </div>
    );
  }

  return (
    <div className="shell flex flex-col gap-12 pb-28 lg:flex-row lg:gap-20">
      <ul className="min-w-0 flex-1 border-t border-white/10">
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <CartLineItem key={`${line.productId}-${line.colorId}`} line={line} roomy />
          ))}
        </AnimatePresence>
      </ul>
      <aside aria-label="Order summary" className="w-full lg:w-[25rem]">
        <div className="flex flex-col gap-7 rounded-[4px] bg-graphite p-6 md:p-8 lg:sticky lg:top-24">
          <h2 className="type-title text-2xl">Summary</h2>
          <FreeShippingBar subtotal={totals.subtotal} />
          <PromoForm />
          <OrderTotals totals={totals} />
          <ButtonLink href="/checkout" size="lg">Check out</ButtonLink>
        </div>
      </aside>
    </div>
  );
}
