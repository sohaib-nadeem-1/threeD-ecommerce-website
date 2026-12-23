"use client";

import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { ProductImage } from "@/components/ui/ProductImage";
import { getProductBySlug } from "@/data/products";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn, type ImageView } from "@/lib/utils";

const product = getProductBySlug("halo-max")!;
const COLOR = "silver";

const chapters: { title: string; body: string; value: number; unit: string; note: string; view: ImageView }[] = [
  {
    title: "Silence that adjusts itself",
    body: "Eight microphones listen to the room and cancel what they hear. Move from a café to a train and Halo Max re-tunes before you notice.",
    value: 48000,
    unit: "samples a second",
    note: "per microphone",
    view: 1,
  },
  {
    title: "A driver stiffer than steel",
    body: "Beryllium is light and very hard to bend, so the diaphragm stops the moment the note does. Fast passages stay separate.",
    value: 40,
    unit: "millimetre driver",
    note: "beryllium-coated",
    view: 4,
  },
  {
    title: "Sixty hours, then five minutes",
    body: "That is most of a fortnight of commutes. When it does run out, five minutes on the cable buys another six hours.",
    value: 60,
    unit: "hours of battery",
    note: "45 with noise cancelling on",
    view: 3,
  },
];

export function Showcase() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const images = gsap.utils.toArray<HTMLElement>(".showcase-image");
      gsap.set(images.slice(1), { autoAlpha: 0 });
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) =>
            setActive(Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length))),
        },
      });
      timeline
        .fromTo(images[0], { scale: 1.3, rotate: -8 }, { scale: 1, rotate: 0, duration: 1 }, 0)
        .to(images[0], { scale: 1.9, autoAlpha: 0, duration: 0.3 }, 0.85)
        .fromTo(images[1], { scale: 0.8 }, { scale: 1.12, duration: 1.15 }, 0.88)
        .to(images[1], { autoAlpha: 1, duration: 0.22 }, 0.88)
        .to(images[1], { autoAlpha: 0, duration: 0.25 }, 1.88)
        .fromTo(images[2], { scale: 1.25, rotate: 14 }, { scale: 1, rotate: 0, duration: 1.05 }, 1.92)
        .to(images[2], { autoAlpha: 1, duration: 0.22 }, 1.92)
        .fromTo(".showcase-word", { xPercent: 4 }, { xPercent: -42, duration: 3 }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="showcase-title" className="relative h-[380svh] bg-graphite">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <h2 id="showcase-title" className="sr-only">{product.name} in detail</h2>
        <p aria-hidden className="showcase-word type-hero absolute top-[8svh] left-0 text-[34vw] whitespace-nowrap text-[#15171d] lg:top-auto lg:bottom-[-4vw]">
          {product.name}
        </p>

        <div className="absolute inset-x-0 top-[4svh] flex h-[52svh] items-center justify-center lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[62%]">
          <div className="absolute size-[80%] bg-[radial-gradient(closest-side,rgb(211_216_227/.16),transparent)]" />
          <div className="relative aspect-square h-[94%] max-w-full lg:h-[min(88svh,58vw)]">
            {chapters.map((chapter) => (
              <div key={chapter.view} className={cn("showcase-image absolute inset-0", chapter.view === 4 && "mask-[radial-gradient(closest-side,black_62%,transparent)]")}>
                <ProductImage product={product} colorId={COLOR} view={chapter.view} sizes="(max-width: 768px) 100vw, 60vw" />
              </div>
            ))}
          </div>
        </div>

        <div className="shell relative mt-auto h-[46svh] lg:my-auto lg:h-[30rem]">
          {chapters.map((chapter, i) => (
            <article
              key={chapter.title}
              inert={active !== i}
              className={cn(
                "absolute inset-y-0 flex w-[calc(100%-2.5rem)] max-w-[27rem] lg:max-w-[21rem] xl:max-w-[27rem] flex-col gap-4 transition-[opacity,translate] duration-700 ease-lux lg:justify-center lg:gap-5",
                active === i ? "opacity-100" : i < active ? "-translate-y-10 opacity-0" : "translate-y-10 opacity-0",
              )}
            >
              <p className="flex flex-col">
                <span className="type-hero text-6xl text-white lg:text-8xl">
                  <Counter value={chapter.value} active={active === i} />
                </span>
                <span className="mt-2 text-lg font-semibold text-white">{chapter.unit}</span>
                <span className="text-mute">{chapter.note}</span>
              </p>
              <h3 className="type-title text-2xl lg:text-4xl">{chapter.title}</h3>
              <p className="leading-relaxed text-silver">{chapter.body}</p>
            </article>
          ))}
        </div>

        <div className="shell absolute inset-x-0 bottom-6 flex items-center justify-between lg:bottom-10">
          <div aria-hidden className="flex gap-2">
            {chapters.map((chapter, i) => (
              <span key={chapter.title} className="h-0.5 w-10 overflow-hidden bg-white/20">
                <span className={cn("block h-full origin-left bg-white transition-transform duration-700 ease-lux", i <= active ? "scale-x-100" : "scale-x-0")} />
              </span>
            ))}
          </div>
          <ButtonLink href={`/product/${product.slug}`} variant="outline">See {product.name}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
