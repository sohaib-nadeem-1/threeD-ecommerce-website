"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { PaymentMethodId } from "@/types";
import { formatPrice } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const copy: Record<PaymentMethodId, { working: string; done: string }> = {
  card: { working: "Processing demo payment", done: "Demo payment successful" },
  wallet: { working: "Processing demo payment", done: "Demo payment successful" },
  bank: { working: "Placing your demo order", done: "Demo order confirmed" },
  cod: { working: "Placing your demo order", done: "Demo order confirmed" },
};

/** Full-screen progress, then a tick, shown between checkout and the confirmation page. */
export function PaymentOverlay({ method, total, done }: { method: PaymentMethodId; total: number; done: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="status"
      data-testid="payment-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[65] flex flex-col items-center justify-center gap-8 bg-ink/95 px-6 text-center outline-none"
    >
      <svg viewBox="0 0 120 120" className="size-32 md:size-40" fill="none" aria-hidden>
        <defs>
          <linearGradient id="pay-light" x1="0" y1="120" x2="120" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3d7bff" />
            <stop offset="1" stopColor="#9a5cff" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="54" stroke="#262932" strokeWidth="4" />
        <motion.circle
          cx="60"
          cy="60"
          r="54"
          stroke="url(#pay-light)"
          strokeWidth="4"
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: done ? 1 : 0.82 }}
          transition={{ duration: done ? 0.4 : 1.5, ease: "easeOut" }}
        />
        {done && (
          <motion.path
            d="M38 62 54 77 84 45"
            stroke="#fff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
          />
        )}
      </svg>
      <div className="flex flex-col gap-3">
        <p className="type-title text-3xl text-white md:text-5xl">{done ? copy[method].done : copy[method].working}</p>
        <p className="text-lg text-silver">{formatPrice(total)} demo total. No real money is charged.</p>
      </div>
    </motion.div>
  );
}
