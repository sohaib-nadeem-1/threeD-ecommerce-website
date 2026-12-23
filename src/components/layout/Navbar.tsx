"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/data/navigation";
import { useHydrated } from "@/hooks/useHydrated";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { useUi } from "@/store/ui";
import { useWishlist } from "@/store/wishlist";
import { NavMenu, type MenuId } from "./NavMenus";

const ease = [0.16, 1, 0.3, 1] as const;
const iconButton =
  "relative flex size-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10";

function CountBadge({ count }: { count: number }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          aria-hidden
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="absolute top-0.5 right-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-ink"
        >
          {count}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function IconAction({ label, children, onClick }: { label: string; children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={iconButton}>
      {children}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const open = useUi((state) => state.open);
  const cartCount = useCart((state) => state.lines.reduce((sum, line) => sum + line.quantity, 0));
  const wishCount = useWishlist((state) => state.ids.length);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenu(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const closeMenu = () => setMenu(null);
  const bag = hydrated ? cartCount : 0;
  const wishes = hydrated ? wishCount : 0;

  return (
    <header
      onPointerLeave={closeMenu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b transition-[opacity,background-color] duration-500",
          scrolled || menu ? "glass border-white/10 opacity-100" : "border-transparent opacity-0",
          menu && "bg-graphite/95!",
        )}
      />
      <div
        className={cn(
          "shell relative flex items-center justify-between transition-[height] duration-500 ease-lux",
          scrolled ? "h-16" : "h-20 md:h-24",
        )}
      >
        <Link href="/" aria-label="NEXORA home" onClick={closeMenu}>
          <Logo className="text-xl md:text-2xl" />
        </Link>

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li
                  key={link.href}
                  className="flex items-center"
                  onPointerEnter={(event) =>
                    event.pointerType === "mouse" && setMenu(link.menu ?? null)
                  }
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    data-active={active}
                    className="seam mx-3 py-2 text-[15px] font-medium text-white"
                  >
                    {link.label}
                  </Link>
                  {link.menu && (
                    <button
                      type="button"
                      aria-label={`${menu === link.menu ? "Close" : "Open"} ${link.label} menu`}
                      aria-expanded={menu === link.menu}
                      onClick={() => setMenu(menu === link.menu ? null : link.menu)}
                      className="-ml-3 flex size-7 items-center justify-center text-mute hover:text-white"
                    >
                      <ChevronDown
                        className={cn("size-3.5 transition-transform duration-300", menu === link.menu && "rotate-180")}
                      />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="-mr-2 flex items-center">
          <IconAction label="Search" onClick={() => open("search")}>
            <Search className="size-5" />
          </IconAction>
          <Link href="/wishlist" aria-label={`Wishlist, ${wishes} saved`} onClick={closeMenu} className={iconButton}>
            <Heart className="size-5" />
            <CountBadge count={wishes} />
          </Link>
          <IconAction label={`Shopping bag, ${bag} items`} onClick={() => open("cart")}>
            <ShoppingBag className="size-5" />
            <CountBadge count={bag} />
          </IconAction>
          <button type="button" aria-label="Open menu" onClick={() => open("menu")} className={cn(iconButton, "md:hidden")}>
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="relative hidden overflow-hidden md:block"
          >
            <motion.div
              key={menu}
              initial={{ y: -14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease, delay: 0.06 }}
              className="shell pt-4 pb-10"
            >
              <NavMenu menu={menu} onNavigate={closeMenu} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
