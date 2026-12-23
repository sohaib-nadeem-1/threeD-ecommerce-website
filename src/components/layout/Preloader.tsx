"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

const KEY = "nexora-intro-seen";
const ease = [0.16, 1, 0.3, 1] as const;

/** Brand intro, shown once per browser session. */
export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Storage can be blocked. The intro then simply plays again.
    }
    const timer = window.setTimeout(() => setVisible(false), seen ? 0 : 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Loading NEXORA"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 0.8, ease }}
          className="intro fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-ink"
        >
          <motion.div
            initial={{ clipPath: "inset(0% 50% 0% 50%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.1, ease }}
          >
            <Logo className="text-[clamp(2.5rem,9vw,8rem)]" />
          </motion.div>
          <motion.span
            aria-hidden
            className="h-0.5 w-[min(60vw,30rem)] bg-linear-to-r from-volt to-violet"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
