"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Uncovers its content with a wipe, like a cover sliding off a product. */
export function Reveal({
  children,
  className,
  from = "bottom",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  from?: "bottom" | "left";
  delay?: number;
}) {
  const hidden = from === "bottom" ? "inset(100% 0% 0% 0%)" : "inset(-10% 100% -20% 0%)";
  const shown = from === "bottom" ? "inset(0% 0% 0% 0%)" : "inset(-10% -5% -20% 0%)";
  return (
    // The outer box is what gets observed: a fully clipped element never intersects.
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      className={className}
    >
      <motion.div
        className="h-full w-full"
        variants={{ hidden: { clipPath: hidden }, shown: { clipPath: shown } }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
