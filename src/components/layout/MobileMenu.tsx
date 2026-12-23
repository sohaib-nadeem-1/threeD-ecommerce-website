"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "@/components/ui/Logo";
import { useOverlay } from "@/hooks/useOverlay";
import { useUi } from "@/store/ui";

const ease = [0.16, 1, 0.3, 1] as const;
const primary = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenu() {
  const visible = useUi((state) => state.overlay === "menu");
  const close = useUi((state) => state.close);
  const ref = useRef<HTMLDivElement>(null);
  useOverlay(visible, ref);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.65, ease }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-graphite md:hidden"
        >
          <div className="shell flex h-20 shrink-0 items-center justify-between">
            <Logo className="text-xl" />
            <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 flex size-11 items-center justify-center text-white">
              <X className="size-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center py-6">
            <ul className="flex flex-col gap-1">
              {primary.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.12 + i * 0.05 }}
                  >
                    <Link href={link.href} onClick={close} className="type-title block py-2 text-[clamp(2.4rem,12vw,4rem)] text-white">
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>
          <div className="shell flex gap-8 border-t border-white/10 py-7 text-lg font-medium text-white">
            <Link href="/wishlist" onClick={close}>Wishlist</Link>
            <Link href="/cart" onClick={close}>Shopping bag</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
