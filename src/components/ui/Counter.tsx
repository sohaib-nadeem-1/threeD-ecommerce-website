"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts up the first time it is seen. */
export function Counter({
  value,
  decimals = 0,
  active,
}: {
  value: number;
  decimals?: number;
  /** Overrides the in-view trigger, for scroll-driven sections. */
  active?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const run = active ?? inView;
  const format = (n: number) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    if (!run) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        if (ref.current)
          ref.current.textContent = n.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
      },
    });
    return () => controls.stop();
  }, [run, value, decimals]);

  return (
    <span ref={ref}>
      {format(value)}
    </span>
  );
}
