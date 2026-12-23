import type { Metadata } from "next";
import Link from "next/link";
import { CollectionLight } from "@/components/home/CollectionLight";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductImage } from "@/components/ui/ProductImage";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";
import { getProductBySlug, products } from "@/data/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse NEXORA by category, from smartphones to speakers.",
};

/** Widths alternate so the page reads as a spread, not a tile wall. */
const widths = ["md:w-[60%]", "md:w-[40%]", "md:w-[40%]", "md:w-[60%]"];

export default function CategoriesPage() {
  return (
    <>
      <PageHeader title="Categories">
        <p>Eight kinds of product. Pick the one you came for.</p>
      </PageHeader>
      <ul className="flex flex-wrap px-1.5 pb-24">
        {categories.map((category, i) => {
          const items = products.filter((product) => product.category === category.id);
          return (
            <li key={category.id} className={cn("w-full p-[3px]", widths[i % widths.length])}>
              <Reveal>
                <Link href={`/shop?category=${category.id}`} className="group relative flex h-[26rem] items-end overflow-hidden rounded-[4px] md:h-[34rem]">
                  <CollectionLight id={category.id} />
                  <span className="absolute top-1/2 left-1/2 size-[min(88vw,25rem)] -translate-x-1/2 -translate-y-[58%] transition-transform duration-1000 ease-lux group-hover:scale-110 md:size-[31rem]">
                    <ProductImage product={getProductBySlug(category.heroSlug)!} sizes="(max-width: 768px) 88vw, 31rem" decorative />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/90 to-transparent" />
                  <span className="relative flex w-full items-end justify-between gap-6 p-6 md:p-8">
                    <span className="flex flex-col gap-2">
                      <span className="type-title text-4xl text-white md:text-5xl">{category.name}</span>
                      <span className="text-silver">{category.tagline}</span>
                    </span>
                    <span className="shrink-0 text-sm text-silver">
                      {items.length} {items.length === 1 ? "product" : "products"}
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </>
  );
}
