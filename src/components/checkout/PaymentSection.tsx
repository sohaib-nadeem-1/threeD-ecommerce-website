"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Banknote, CreditCard, Landmark, Wallet } from "lucide-react";
import { useState } from "react";
import { TextField } from "@/components/ui/Field";
import { paymentMethods } from "@/data/commerce";
import { formatCardNumber, formatCvv, formatExpiry, type CardDetails, type FieldErrors } from "@/lib/validation";
import type { PaymentMethodId } from "@/types";
import { CardPreview } from "./CardPreview";
import { ChoiceCard } from "./ChoiceCard";

const icons: Record<PaymentMethodId, typeof Wallet> = {
  card: CreditCard,
  cod: Banknote,
  bank: Landmark,
  wallet: Wallet,
};

const DEMO_CARD: CardDetails = { number: "4242 4242 4242 4242", name: "Demo Customer", expiry: "12/34", cvv: "123" };

function CardForm({
  card,
  errors,
  onChange,
}: {
  card: CardDetails;
  errors: FieldErrors;
  onChange: (patch: Partial<CardDetails>) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="flex flex-col gap-8 xl:flex-row xl:items-start">
      <div className="flex flex-col items-start gap-4 xl:w-[23rem] xl:shrink-0">
        <CardPreview card={card} flipped={flipped} />
        <button type="button" onClick={() => onChange(DEMO_CARD)} className="text-sm font-semibold text-white underline underline-offset-4">
          Fill in the demo card
        </button>
      </div>
      <div className="flex flex-1 flex-wrap gap-4">
        <TextField id="card-number" label="Card number" inputMode="numeric" autoComplete="off" placeholder="4242 4242 4242 4242" className="w-full" value={card.number} error={errors["card-number"]} onChange={(e) => onChange({ number: formatCardNumber(e.target.value) })} />
        <TextField id="card-name" label="Name on card" autoComplete="off" className="w-full" value={card.name} error={errors["card-name"]} onChange={(e) => onChange({ name: e.target.value.slice(0, 40) })} />
        <TextField id="card-expiry" label="Expiry date" inputMode="numeric" autoComplete="off" placeholder="MM/YY" className="min-w-32 flex-1" value={card.expiry} error={errors["card-expiry"]} onChange={(e) => onChange({ expiry: formatExpiry(e.target.value) })} />
        <TextField id="card-cvv" label="CVV" inputMode="numeric" autoComplete="off" placeholder="123" className="min-w-32 flex-1" value={card.cvv} error={errors["card-cvv"]} onFocus={() => setFlipped(true)} onBlur={() => setFlipped(false)} onChange={(e) => onChange({ cvv: formatCvv(e.target.value) })} />
      </div>
    </div>
  );
}

const notes: Record<Exclude<PaymentMethodId, "card">, string> = {
  cod: "In a live store you would pay the courier in cash when the parcel arrives. No courier is booked in this demo.",
  bank: "A live store would show its account details here. This demo has no account, so there is nothing to transfer.",
  wallet: "A live store would open Apple Pay, Google Pay or a similar wallet at this point. This demo skips that step.",
};

export function PaymentSection({
  method,
  onMethod,
  card,
  onCard,
  errors,
}: {
  method: PaymentMethodId;
  onMethod: (method: PaymentMethodId) => void;
  card: CardDetails;
  onCard: (patch: Partial<CardDetails>) => void;
  errors: FieldErrors;
}) {
  return (
    <div className="flex flex-col gap-6">
      <p className="rounded-[3px] border border-violet/50 bg-violet/10 px-4 py-3 text-sm text-silver">
        <strong className="text-white">This is a demo. Please don’t enter a real card.</strong> Nothing you type here is sent, saved or charged.
      </p>
      <div className="flex flex-wrap gap-3">
        {(Object.keys(paymentMethods) as PaymentMethodId[]).map((id) => {
          const Icon = icons[id];
          return (
            <ChoiceCard
              key={id}
              name="payment"
              value={id}
              checked={method === id}
              onSelect={() => onMethod(id)}
              title={paymentMethods[id].name}
              note={paymentMethods[id].note}
              icon={<Icon className="size-6" />}
              className="w-full sm:w-[calc(50%-0.375rem)]"
            />
          );
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={method}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {method === "card" ? <CardForm card={card} errors={errors} onChange={onCard} /> : <p className="max-w-xl text-silver">{notes[method]}</p>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
