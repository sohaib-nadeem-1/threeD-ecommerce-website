import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { getProductBySlug } from "@/data/products";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <p aria-hidden className="type-hero absolute inset-x-0 text-center text-[46vw] text-[#111319] select-none">404</p>
      <div className="absolute top-[12%] right-[-6%] size-[62vw] rotate-12 md:top-1/2 md:right-[2%] md:size-[min(50vw,46rem)] md:-translate-y-1/2">
        <ProductImage product={getProductBySlug("drift-buds")!} view={3} decorative sizes="46rem" />
      </div>
      <div className="shell relative flex flex-col max-md:pt-72 items-start gap-6">
        <h1 className="type-title max-w-2xl text-5xl md:text-7xl">This page isn’t here</h1>
        <p className="max-w-md text-lg text-silver">The link may be old, or the address may have a typo. The shop is a good place to pick up again.</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/shop" size="lg">Browse the shop</ButtonLink>
          <ButtonLink href="/" variant="outline" size="lg">Go home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
