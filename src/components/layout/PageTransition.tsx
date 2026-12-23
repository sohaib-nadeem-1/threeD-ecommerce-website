"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const ease = [0.76, 0, 0.24, 1] as const;

/** A shutter that lifts off each new page. It sits above the page, so sticky layouts are untouched. */
export function PageTransition() {
  const pathname = usePathname();
  return (
    <motion.div
      key={pathname}
      aria-hidden
      className="page-shutter pointer-events-none fixed inset-0 z-[70] origin-top bg-ink"
      initial={{ y: "0%" }}
      animate={{ y: "-101%" }}
      transition={{ duration: 0.75, ease, delay: 0.05 }}
    >
      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-volt to-violet" />
    </motion.div>
  );
}
