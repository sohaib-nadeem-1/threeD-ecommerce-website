"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import type { CardDetails } from "@/lib/validation";

const face = "absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[14px] p-[6%] backface-hidden";

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block h-[1.2em] w-[0.66em] overflow-hidden text-center">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Ribbon() {
  return (
    <svg aria-hidden viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="card-light" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#3d7bff" />
          <stop offset=".6" stopColor="#9a5cff" />
          <stop offset="1" stopColor="#d3d8e3" />
        </linearGradient>
      </defs>
      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={i}
          d={`M-20 ${190 + i * 2.6} C 110 ${60 + i * 6.4}, 210 ${290 - i * 5}, 420 ${20 + i * 4.2}`}
          fill="none"
          stroke="url(#card-light)"
          strokeWidth=".8"
          opacity={0.15 + 0.5 * Math.sin((i / 33) * Math.PI)}
        />
      ))}
    </svg>
  );
}

/** Live card preview. Turns over while the security code is being typed. */
export function CardPreview({ card, flipped }: { card: CardDetails; flipped: boolean }) {
  const slots = card.number.replace(/\D/g, "").padEnd(16, "•").split("");
  return (
    <div aria-hidden className="w-full max-w-[25rem] perspective-[1200px]" data-testid="card-preview" data-flipped={flipped}>
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[1.586] w-full transform-3d"
      >
        <div className={`${face} border border-white/15 bg-[#0a0b12]`}>
          <Ribbon />
          <div className="relative flex items-start justify-between">
            <Logo className="text-lg" />
            <span className="text-sm text-silver">Demo card</span>
          </div>
          <div className="relative flex flex-col gap-[0.9em]">
            <div className="flex justify-between text-[clamp(1.05rem,5vw,1.4rem)] font-semibold text-white">
              {[0, 4, 8, 12].map((start) => (
                <span key={start}>
                  {slots.slice(start, start + 4).map((digit, i) => (
                    <Digit key={i} value={digit} />
                  ))}
                </span>
              ))}
            </div>
            <div className="flex items-end justify-between gap-4 text-white">
              <span className="truncate font-medium">{card.name || "Name on card"}</span>
              <span>{card.expiry || "MM/YY"}</span>
            </div>
          </div>
        </div>
        <div className={`${face} rotate-y-180 border border-white/15 bg-[#0a0b12]`}>
          <Ribbon />
          <div className="absolute inset-x-0 top-[12%] h-[20%] bg-black" />
          <div className="relative mt-[36%] flex h-[17%] items-center justify-end rounded-[2px] bg-silver px-3 text-lg font-semibold text-ink">
            {card.cvv || "•••"}
          </div>
          <span className="relative text-xs text-silver">Not a real card. For demonstration only.</span>
        </div>
      </motion.div>
    </div>
  );
}
