import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "NEXORA. The future is in your hands.", template: "%s | NEXORA" },
  description:
    "Smartphones, laptops, audio, wearables, gaming gear and cameras from NEXORA. A demo storefront.",
};

export const viewport: Viewport = { themeColor: "#050507", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{".intro,.page-shutter{display:none!important}"}</style>
        </noscript>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-[3px] bg-white px-4 py-3 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <Preloader />
        <PageTransition />
        <SmoothScroll />
        <Cursor />
        <Navbar />
        <MobileMenu />
        <SearchOverlay />
        <CartDrawer />
        <main id="main" className="min-h-svh">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
