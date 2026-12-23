import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/products/ShopView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Shop",
  description: "All NEXORA products. Filter by category and price, or search.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<PageHeader title="Shop" />}>
      <ShopView />
    </Suspense>
  );
}
