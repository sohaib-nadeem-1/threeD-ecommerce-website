"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProductImage } from "@/components/ui/ProductImage";
import { SplitText } from "@/components/ui/SplitText";
import { getProductBySlug } from "@/data/products";
import { useInViewport } from "@/hooks/useInViewport";
import { useSceneQuality } from "@/hooks/useSceneQuality";
import { gsap, useGSAP } from "@/lib/gsap";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((module) => module.HeroScene),
  { ssr: false },
);

const phone = getProductBySlug("nexora-n1-pro")!;

function StillPhone() {
  return (
    <div className="hero-still absolute inset-0 flex items-center justify-center">
      <div className="absolute size-[70vmin] rounded-full bg-[radial-gradient(circle,rgb(46_107_255/.32),rgb(139_69_255/.16)_45%,transparent_68%)]" />
      <div className="relative size-[min(92vmin,56rem)]">
        <ProductImage product={phone} priority sizes="92vmin" />
      </div>
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const quality = useSceneQuality();
  const visible = useInViewport(root);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-title .char", {
          yPercent: 115,
          duration: 1.3,
          stagger: 0.024,
          ease: "expo.out",
          delay: 0.55,
        });
        gsap.from(".hero-aside", { autoAlpha: 0, duration: 1.2, delay: 1.5 });

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              progress.current = self.progress;
            },
          },
        });
        timeline
          .to(".hero-line-a", { yPercent: -70, autoAlpha: 0, duration: 0.4 }, 0)
          .to(".hero-line-b", { yPercent: 60, autoAlpha: 0, duration: 0.32 }, 0)
          .to(".hero-aside-wrap", { autoAlpha: 0, duration: 0.15 }, 0)
          .fromTo(".hero-second", { autoAlpha: 0, x: -70 }, { autoAlpha: 1, x: 0, duration: 0.3 }, 0.5)
          .to({}, { duration: 0.2 });
      });
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hero-second", { display: "none" });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Introduction" className="relative h-[250svh] motion-reduce:h-svh">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <h1 className="sr-only">The future is in your hands.</h1>

        <div aria-hidden className="hero-title pointer-events-none contents">
          {/* Behind the phone: the words part to make room for it. */}
          <p className="hero-line-a type-hero shell absolute inset-x-0 top-[13svh] z-0 flex justify-between text-[11.6vw] text-white uppercase md:top-[21svh] md:text-[8.8vw]">
            <SplitText text="The" />
            <SplitText text="future" />
          </p>
          {/* In front of the phone. */}
          <p className="hero-line-b type-hero absolute inset-x-0 bottom-[27svh] z-20 px-4 text-center text-[13vw] text-white uppercase drop-shadow-[0_4px_30px_rgb(5_5_7/.6)] md:bottom-[24svh] md:text-[7.6vw] md:whitespace-nowrap">
            <SplitText text="is in your hands." />
          </p>
        </div>

        <div className="absolute inset-0 z-10">
          {quality === "none" && <StillPhone />}
          {quality && quality !== "none" && (
            <SceneBoundary fallback={<StillPhone />}>
              <HeroScene progress={progress} quality={quality} active={visible} />
            </SceneBoundary>
          )}
        </div>

        <div className="hero-aside-wrap absolute inset-x-0 bottom-0 z-30">
          <div className="hero-aside shell flex flex-col gap-6 pb-8 md:flex-row md:items-end md:justify-between md:pb-12">
            <p className="max-w-[26rem] text-base leading-relaxed text-silver md:text-lg">
              Phones, audio, cameras and machines, shaped by one studio and lit by one line.
            </p>
            <Magnetic>
              <ButtonLink href="/shop" size="lg" className="max-md:w-full">
                Explore collection
              </ButtonLink>
            </Magnetic>
          </div>
        </div>

        <div className="hero-second invisible absolute inset-0 z-20 flex items-end pb-14 md:items-center md:pb-0">
          <div className="shell">
            <div className="flex max-w-[34rem] flex-col items-start gap-5 max-md:rounded-[4px] max-md:bg-ink/70 max-md:p-5">
              <h2 className="type-title text-4xl md:text-6xl xl:text-7xl">Turn it over. It gets better.</h2>
              <p className="max-w-md text-silver md:text-lg">
                {phone.name} carries three full-size lenses down one spine of glass, in a frame cut from a single piece of titanium.
              </p>
              <ButtonLink href={`/product/${phone.slug}`} variant="outline" size="lg">
                See {phone.name}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
