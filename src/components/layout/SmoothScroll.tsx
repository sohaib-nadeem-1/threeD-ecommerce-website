"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotionQuery } from "@/hooks/useMediaQuery";
import { useUi } from "@/store/ui";

/** Lenis drives the scroll, GSAP's ticker drives Lenis, so both share one clock. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const overlayOpen = useUi((state) => state.overlay !== null);
  const reduced = useReducedMotionQuery();

  useEffect(() => {
    if (reduced) return;
    const instance = new Lenis({ duration: 1.1, anchors: true });
    lenis.current = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (overlayOpen) lenis.current?.stop();
    else lenis.current?.start();
    document.documentElement.style.overflow = overlayOpen ? "hidden" : "";
  }, [overlayOpen]);

  return null;
}
