"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Price } from "@/components/ui/Price";
import { ProductImage } from "@/components/ui/ProductImage";
import { Rating } from "@/components/ui/Rating";
import { Reveal } from "@/components/ui/Reveal";
import { carouselProducts } from "@/data/products";
import { useCarouselRotation } from "@/hooks/useCarouselRotation";
import { useInViewport } from "@/hooks/useInViewport";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { cn } from "@/lib/utils";
import { CarouselFallback } from "./CarouselFallback";

const CarouselScene = dynamic(
  () => import("@/components/three/CarouselScene").then((module) => module.CarouselScene),
  { ssr: false },
);

const ease = [0.16, 1, 0.3, 1] as const;
const arrow =
  "flex size-14 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-ink";

export function ProductCarousel() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const quality = useSceneQuality();
  const visible = useInViewport(root);
  const { index, angle, dragging, turn, goTo, onAngle, handlers } = useCarouselRotation(carouselProducts.length);
  const product = carouselProducts[index];

  useEffect(() => {
    onAngle((value) => stage.current?.style.setProperty("--angle", `${value}deg`));
    return () => onAngle(null);
  }, [onAngle]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") turn(-1);
    if (event.key === "ArrowRight") turn(1);
  };

  const fallback = <CarouselFallback products={carouselProducts} />;

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Product showroom"
      onKeyDown={onKeyDown}
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div className="shell relative z-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <Reveal from="left">
          <h2 className="type-title text-[clamp(2.4rem,6vw,6rem)]">Walk the showroom</h2>
        </Reveal>
        <p className="max-w-xs text-mute">Drag the ring, use the arrows, or pick a product below.</p>
      </div>

      <div
        ref={stage}
        {...handlers}
        data-cursor="Drag"
        data-testid="carousel-stage"
        className={cn(
          "relative mask-[linear-gradient(to_bottom,transparent,black_14%,black_78%,transparent)] h-[58svh] min-h-[22rem] touch-pan-y select-none md:h-[66svh]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        {quality === "none" && fallback}
        {quality && quality !== "none" && (
          <SceneBoundary fallback={fallback}>
            <CarouselScene products={carouselProducts} angle={angle} quality={quality} active={visible} />
          </SceneBoundary>
        )}
      </div>

      <div className="shell relative z-10 flex flex-col gap-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-h-44 flex-1 md:min-h-40" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.32, ease }}
                className="flex flex-col gap-3"
              >
                <h3 className="type-title text-4xl md:text-6xl" data-testid="carousel-name">{product.name}</h3>
                <p className="max-w-lg text-silver">{product.tagline}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Price product={product} />
                  <Rating value={product.rating} count={product.reviewCount} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-2 sm:mr-3">
              <Magnetic>
                <button type="button" aria-label="Previous product" onClick={() => turn(-1)} className={arrow}>
                  <ChevronLeft className="size-5" />
                </button>
              </Magnetic>
              <Magnetic>
                <button type="button" aria-label="Next product" onClick={() => turn(1)} className={arrow}>
                  <ChevronRight className="size-5" />
                </button>
              </Magnetic>
            </div>
            <AddToCartButton product={product} size="lg" className="max-sm:flex-1" />
            <ButtonLink href={`/product/${product.slug}`} variant="outline" size="lg" className="max-sm:w-full">
              Explore product
            </ButtonLink>
          </div>
        </div>

        <ul className="no-scrollbar -mx-2 flex gap-1 overflow-x-auto border-t border-white/10 pt-4">
          {carouselProducts.map((item, i) => (
            <li key={item.id} className="min-w-20 flex-1">
              <button
                type="button"
                aria-label={`Show ${item.name}`}
                aria-current={i === index}
                data-active={i === index}
                onClick={() => goTo(i)}
                className="seam flex w-full justify-center py-2"
              >
                <span className={cn("relative size-16 transition-opacity duration-500 md:size-20", i === index ? "opacity-100" : "opacity-45 hover:opacity-90")}>
                  <ProductImage product={item} sizes="80px" decorative />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
