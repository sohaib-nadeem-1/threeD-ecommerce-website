"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useOverlay } from "@/hooks/useOverlay";
import { useUi } from "@/store/ui";
import { CartLineItem } from "./CartLineItem";
import { FreeShippingBar } from "./FreeShippingBar";
import { OrderTotals } from "./OrderTotals";

const ease = [0.16, 1, 0.3, 1] as const;

function DrawerContent() {
  const close = useUi((state) => state.close);
  const { lines, totals } = useCartSummary();

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-start justify-center gap-4 px-6 md:px-8">
        <p className="type-title text-3xl text-white">Your bag is empty</p>
        <p className="text-mute">Anything you add will wait here, even if you close the tab.</p>
        <ButtonLink href="/shop" onClick={close}>Browse the shop</ButtonLink>
      </div>
    );
  }

  return (
    <>
      <div className="px-6 pb-4 md:px-8">
        <FreeShippingBar subtotal={totals.subtotal} />
      </div>
      <ul data-lenis-prevent className="flex-1 overflow-x-hidden overflow-y-auto px-6 md:px-8">
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <CartLineItem key={`${line.productId}-${line.colorId}`} line={line} onNavigate={close} />
          ))}
        </AnimatePresence>
      </ul>
      <div className="flex flex-col gap-5 border-t border-white/10 px-6 py-6 md:px-8">
        <OrderTotals totals={totals} />
        <div className="flex gap-3">
          <ButtonLink href="/cart" variant="outline" size="lg" className="flex-1" onClick={close}>View bag</ButtonLink>
          <ButtonLink href="/checkout" size="lg" className="flex-1" onClick={close}>Check out</ButtonLink>
        </div>
      </div>
    </>
  );
}

export function CartDrawer() {
  const visible = useUi((state) => state.overlay === "cart");
  const close = useUi((state) => state.close);
  const ref = useRef<HTMLDivElement>(null);
  useOverlay(visible, ref);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div key="cart" className="fixed inset-0 z-[60]">
          <motion.div
            aria-hidden
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/65 backdrop-blur-[3px]"
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col border-l border-white/10 bg-graphite"
          >
            <div className="flex items-center justify-between px-6 py-5 md:px-8">
              <h2 className="type-title text-2xl">Shopping bag</h2>
              <button type="button" onClick={close} aria-label="Close bag" className="-mr-3 flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
            <DrawerContent />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
