import type { Metadata } from "next";
import { WishlistView } from "@/components/products/WishlistView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <>
      <PageHeader title="Wishlist" />
      <WishlistView />
    </>
  );
}
