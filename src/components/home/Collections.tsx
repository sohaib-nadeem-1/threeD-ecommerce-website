"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductImage } from "@/components/ui/ProductImage";
import { Reveal } from "@/components/ui/Reveal";
import { categories } from "@/data/categories";
import { getProductBySlug } from "@/data/products";
import { cn } from "@/lib/utils";
import { CollectionLight } from "./CollectionLight";

const featured = categories.slice(0, 5);

export function Collections() {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="collections-title" className="py-20 lg:py-28">
      <div className="shell mb-10 lg:mb-14">
        <Reveal from="left">
          <h2 id="collections-title" className="type-title text-[clamp(2.4rem,6vw,6rem)]">
            Five collections, five kinds of light
          </h2>
        </Reveal>
      </div>

      <ul className="flex flex-col gap-1.5 px-1.5 lg:h-[78svh] lg:min-h-[34rem] lg:flex-row">
        {featured.map((category, i) => {
          const active = open === i;
          return (
            <li
              key={category.id}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
              onFocus={() => setOpen(i)}
              className={cn(
                "group relative h-[62svh] min-h-[22rem] overflow-hidden rounded-[4px] transition-[flex-grow] duration-[900ms] ease-lux lg:h-auto lg:min-h-0 lg:basis-0",
                active ? "lg:grow-[3.4]" : "lg:grow",
              )}
            >
              <Link href={`/shop?category=${category.id}`} className="absolute inset-0 flex flex-col justify-end">
                <CollectionLight id={category.id} />
                <span
                  className={cn(
                    "absolute top-[42%] left-1/2 size-[min(80vw,30rem)] -translate-x-1/2 -translate-y-1/2 transition-transform duration-[1100ms] ease-lux lg:size-[34rem]",
                    active ? "lg:scale-100 lg:rotate-0" : "lg:scale-[0.62] lg:-rotate-12",
                  )}
                >
                  <ProductImage product={getProductBySlug(category.heroSlug)!} sizes="(max-width: 768px) 80vw, 34rem" decorative />
                </span>
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/90 to-transparent" />
                <span className="relative flex flex-col gap-2 p-6 lg:p-7">
                  <span className={cn("type-title text-white transition-[font-size] duration-700 ease-lux", active ? "text-4xl lg:text-5xl" : "text-4xl lg:text-[1.35rem]")}>
                    {category.name}
                  </span>
                  <span className={cn("max-w-sm text-silver transition-opacity duration-500 lg:whitespace-nowrap", active ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0")}>
                    {category.tagline}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
