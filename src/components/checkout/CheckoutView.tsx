"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { OrderTotals } from "@/components/cart/OrderTotals";
import { PromoForm } from "@/components/cart/PromoForm";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SelectField, TextField } from "@/components/ui/Field";
import { countries, shippingMethods } from "@/data/commerce";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useHydrated } from "@/hooks/useHydrated";
import { createOrderId } from "@/lib/order";
import { findDiscount, getShippingPrice } from "@/lib/pricing";
import { formatPrice } from "@/lib/utils";
import { validateCheckout, type CardDetails, type FieldErrors } from "@/lib/validation";
import { useCart } from "@/store/cart";
import { useOrder } from "@/store/order";
import type { CustomerDetails, PaymentMethodId, ShippingMethodId } from "@/types";
import { ChoiceCard } from "./ChoiceCard";
import { OrderLines } from "./OrderLines";
import { PaymentOverlay } from "./PaymentOverlay";
import { PaymentSection } from "./PaymentSection";

const emptyCustomer: CustomerDetails = { fullName: "", email: "", phone: "", country: "", city: "", address: "", postalCode: "" };
const emptyCard: CardDetails = { number: "", name: "", expiry: "", cvv: "" };
const half = "w-full sm:w-[calc(50%-0.5rem)]";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-t border-white/15 pt-8">
      <h2 className="type-title text-2xl md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export function CheckoutView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const clearCart = useCart((state) => state.clear);
  const setLastOrder = useOrder((state) => state.setLastOrder);
  const [customer, setCustomer] = useState(emptyCustomer);
  // Card fields live in this component only and vanish with it.
  const [card, setCard] = useState(emptyCard);
  const [shipping, setShipping] = useState<ShippingMethodId>("standard");
  const [payment, setPayment] = useState<PaymentMethodId>("card");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"editing" | "placing" | "paid" | "placed">("editing");
  const { lines, promoCode, totals } = useCartSummary(shipping);

  if (!hydrated || status === "placed") return <div className="shell min-h-[60vh]" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="shell pb-24">
        <EmptyState
          title="There’s nothing to check out"
          body="Your bag is empty. Add a product first, then come back here."
          action={<ButtonLink href="/shop" size="lg">Browse the shop</ButtonLink>}
        />
      </div>
    );
  }

  const clearError = (...keys: (keyof FieldErrors)[]) =>
    setErrors((old) => Object.fromEntries(Object.entries(old).filter(([key]) => !keys.includes(key as keyof FieldErrors))));

  const field = (key: keyof CustomerDetails) => ({
    id: key,
    value: customer[key],
    error: errors[key],
    onChange: (event: { target: { value: string } }) => {
      setCustomer((old) => ({ ...old, [key]: event.target.value }));
      clearError(key);
    },
  });

  const onCard = (patch: Partial<CardDetails>) => {
    setCard((old) => ({ ...old, ...patch }));
    clearError(...(Object.keys(patch).map((key) => `card-${key}`) as (keyof FieldErrors)[]));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (status !== "editing") return;
    const found = validateCheckout(customer, payment, card);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setStatus("placing");
    window.setTimeout(() => setStatus("paid"), 1600);
    window.setTimeout(() => {
      setLastOrder({
        id: createOrderId(),
        placedAt: new Date().toISOString(),
        lines,
        customer,
        shippingMethod: shipping,
        paymentMethod: payment,
        promoCode: totals.discount > 0 || findDiscount(promoCode)?.type === "shipping" ? promoCode : null,
        totals,
      });
      setStatus("placed");
      clearCart();
      router.push("/order-confirmation");
    }, 3400);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={onSubmit} noValidate className="shell flex flex-col gap-12 pb-28 lg:flex-row lg:gap-16">
      <div className="flex min-w-0 flex-1 flex-col gap-12">
        <Section title="Your details">
          <div className="flex flex-wrap gap-4">
            <TextField {...field("fullName")} label="Full name" autoComplete="name" className="w-full" />
            <TextField {...field("email")} label="Email" type="email" autoComplete="email" className={half} />
            <TextField {...field("phone")} label="Phone number" type="tel" autoComplete="tel" className={half} />
          </div>
        </Section>

        <Section title="Shipping address">
          <div className="flex flex-wrap gap-4">
            <SelectField {...field("country")} label="Country" autoComplete="country-name" className={half}>
              <option value="">Choose a country</option>
              {countries.map((country) => (
                <option key={country}>{country}</option>
              ))}
            </SelectField>
            <TextField {...field("city")} label="City" autoComplete="address-level2" className={half} />
            <TextField {...field("address")} label="Address" autoComplete="street-address" className="w-full sm:w-[calc(66.666%-0.5rem)]" />
            <TextField {...field("postalCode")} label="Postal code" autoComplete="postal-code" className="w-full sm:w-[calc(33.333%-0.5rem)]" />
          </div>
        </Section>

        <Section title="Shipping method">
          <div className="flex flex-col gap-3 sm:flex-row">
            {(Object.keys(shippingMethods) as ShippingMethodId[]).map((id) => {
              const price = getShippingPrice(id, totals.subtotal, findDiscount(promoCode));
              return (
                <ChoiceCard
                  key={id}
                  name="shipping"
                  value={id}
                  checked={shipping === id}
                  onSelect={() => setShipping(id)}
                  title={shippingMethods[id].name}
                  note={shippingMethods[id].estimate}
                  aside={price === 0 ? "Free" : formatPrice(price)}
                  className="flex-1"
                />
              );
            })}
          </div>
        </Section>

        <Section title="Payment">
          <PaymentSection
            method={payment}
            onMethod={(next) => {
              setPayment(next);
              clearError("card-number", "card-name", "card-expiry", "card-cvv");
            }}
            card={card}
            onCard={onCard}
            errors={errors}
          />
        </Section>
      </div>

      <aside aria-label="Order summary" className="w-full lg:w-[26rem] lg:shrink-0">
        <div className="scroll-slim flex flex-col gap-6 rounded-[4px] bg-graphite p-6 md:p-8 lg:sticky lg:top-20 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto">
          <h2 className="type-title text-2xl">Order summary</h2>
          {/* Only the product list scrolls, so the total and the button stay in view. */}
          <div data-lenis-prevent className="scroll-slim lg:min-h-24 lg:shrink lg:overflow-y-auto">
            <OrderLines lines={lines} />
          </div>
          <PromoForm />
          <OrderTotals totals={totals} />
          <Button type="submit" size="lg" disabled={status !== "editing"}>
            {status === "editing" ? `Place demo order, ${formatPrice(totals.total)}` : "Placing demo order"}
          </Button>
          <p role="status" className={errorCount ? "text-sm text-alert" : "text-sm text-mute"}>
            {errorCount
              ? `${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} attention before you can place the order.`
              : "No payment will be taken."}
          </p>
        </div>
      </aside>
      {status !== "editing" && <PaymentOverlay method={payment} total={totals.total} done={status === "paid"} />}
    </form>
  );
}
