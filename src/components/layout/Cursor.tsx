"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer, useReducedMotionQuery } from "@/hooks/useMediaQuery";

type Mode = { kind: "idle" | "link" | "label" | "hidden"; label?: string };

/** Ring that trails the native cursor. Add data-cursor="Drag" to give an area a label. */
export function Cursor() {
  const enabled = useFinePointer();
  const reduced = useReducedMotionQuery();
  const [mode, setMode] = useState<Mode>({ kind: "hidden" });
  const x = useSpring(useMotionValue(-100), { stiffness: 480, damping: 36, mass: 0.5 });
  const y = useSpring(useMotionValue(-100), { stiffness: 480, damping: 36, mass: 0.5 });
  const active = enabled && !reduced;

  useEffect(() => {
    if (!active) return;
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element | null;
      const interactive = target?.closest("a, button, label, input, select");
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const next: Mode = interactive
        ? { kind: interactive.matches("input, select") ? "hidden" : "link" }
        : labelled
          ? { kind: "label", label: labelled.dataset.cursor }
          : { kind: "idle" };
      setMode((old) => (old.kind === next.kind && old.label === next.label ? old : next));
    };
    const onLeave = () => setMode({ kind: "hidden" });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [active, x, y]);

  if (!active) return null;
  const size = { idle: 26, link: 46, label: 84, hidden: 0 }[mode.kind];

  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-[90]">
      <motion.div
        animate={{ width: size, height: size, opacity: mode.kind === "hidden" ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 text-sm font-semibold text-white"
        style={{ backgroundColor: mode.kind === "label" ? "rgb(5 5 7 / .55)" : "transparent" }}
      >
        {mode.kind === "label" && mode.label}
      </motion.div>
    </motion.div>
  );
}
