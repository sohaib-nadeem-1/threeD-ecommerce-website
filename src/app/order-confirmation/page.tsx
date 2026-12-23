import type { Metadata } from "next";
import { ConfirmationView } from "@/components/checkout/ConfirmationView";

export const metadata: Metadata = { title: "Order confirmation" };

export default function OrderConfirmationPage() {
  return <ConfirmationView />;
}
