"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { OrderTotals } from "@/components/cart/OrderTotals";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { paymentMethods, shippingMethods } from "@/data/commerce";
import { useHydrated } from "@/hooks/useHydrated";
import { deliveryWindow } from "@/lib/order";
import { useOrder } from "@/store/order";
import { OrderLines } from "./OrderLines";

const ease = [0.16, 1, 0.3, 1] as const;

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 border-b border-white/10 py-5">
      <dt className="text-sm text-mute">{label}</dt>
      <dd className="leading-relaxed text-white">{children}</dd>
    </div>
  );
}

export function ConfirmationView() {
  const hydrated = useHydrated();
  const order = useOrder((state) => state.lastOrder);
  if (!hydrated) return <div className="shell min-h-svh" aria-busy="true" />;

  if (!order) {
    return (
      <div className="shell pt-40 pb-24">
        <EmptyState
          title="No order on this device"
          body="Orders appear here after you complete the demo checkout."
          action={<ButtonLink href="/shop" size="lg">Browse the shop</ButtonLink>}
        />
      </div>
    );
  }

  const { customer } = order;
  return (
    <div className="shell pt-36 pb-28 md:pt-44">
      <header className="flex flex-col gap-6 pb-14">
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.5 }}
          className="h-0.5 w-full origin-left bg-linear-to-r from-volt to-violet"
        />
        <h1 className="type-hero text-[clamp(2.6rem,8vw,8rem)]">{order.paymentMethod === "card" || order.paymentMethod === "wallet" ? "Demo payment successful" : "Demo order placed"}</h1>
        <p className="max-w-xl text-lg text-silver">
          Thank you, {customer.fullName.split(" ")[0]}. Your order number is{" "}
          <strong className="text-white" data-testid="order-id">{order.id}</strong>. This is a demonstration, so no payment was taken and nothing will ship.
        </p>
      </header>

      <div className="flex flex-col gap-14 lg:flex-row lg:gap-20">
        <section aria-labelledby="delivery" className="flex-1">
          <h2 id="delivery" className="type-title mb-2 text-2xl md:text-3xl">Delivery</h2>
          <dl>
            <Detail label="Estimated arrival">{deliveryWindow(order.placedAt, order.shippingMethod)}</Detail>
            <Detail label="Method">{shippingMethods[order.shippingMethod].name}, {shippingMethods[order.shippingMethod].estimate}</Detail>
            <Detail label="Address">
              {customer.fullName}<br />
              {customer.address}<br />
              {customer.city} {customer.postalCode}<br />
              {customer.country}
            </Detail>
            <Detail label="Contact">{customer.email}<br />{customer.phone}</Detail>
            <Detail label="Payment method chosen">{paymentMethods[order.paymentMethod].name}</Detail>
          </dl>
        </section>
        <section aria-labelledby="items" className="flex flex-col gap-6 rounded-[4px] bg-graphite p-6 md:p-8 lg:w-[30rem]">
          <h2 id="items" className="type-title text-2xl md:text-3xl">What you ordered</h2>
          <OrderLines lines={order.lines} />
          <OrderTotals totals={order.totals} />
          <ButtonLink href="/shop" size="lg">Continue shopping</ButtonLink>
        </section>
      </div>
    </div>
  );
}
