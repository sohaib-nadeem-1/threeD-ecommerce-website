"use client";

import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * The type itself does the moving: each line starts condensed and dim, and is
 * stretched along the font's width axis as the light passes over it.
 */
export function BrandMoment() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.7 },
        });
        timeline.fromTo(".brand-beam", { top: "-10%" }, { top: "110%", duration: 3.2 }, 0);
        gsap.utils.toArray<HTMLElement>(".brand-line").forEach((line, i) => {
          timeline.fromTo(
            line,
            { fontStretch: "75%", color: "#23262f", xPercent: i % 2 ? 26 : -4 },
            { fontStretch: "125%", color: "#ffffff", xPercent: 0, duration: 1.3, ease: "power2.out" },
            0.35 + i * 0.6,
          );
        });
        timeline.fromTo(".brand-close", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 2.7);
        timeline.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Technology that moves you" className="relative h-[300svh] motion-reduce:h-svh">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div aria-hidden className="brand-beam absolute inset-x-0 h-[46svh] -translate-y-1/2">
          <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_25%_50%,rgb(61_123_255/.42),transparent),radial-gradient(60%_50%_at_78%_50%,rgb(154_92_255/.4),transparent)]" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-linear-to-r from-volt via-white to-violet" />
        </div>
        <div className="shell relative">
          <h2 className="type-hero text-[11.4vw] text-white uppercase md:text-[10.6vw]">
            <span className="sr-only">Technology that moves you.</span>
            {["Technology", "that moves", "you."].map((line) => (
              <span key={line} aria-hidden className="brand-line block whitespace-nowrap">
                {line}
              </span>
            ))}
          </h2>
          <div className="brand-close mt-8 flex flex-col items-start gap-6 md:absolute md:top-[calc(66.7%+1rem)] md:left-[46%] md:mt-0 md:max-w-sm">
            <p className="text-lg text-silver">
              We measure a product by what it lets you stop thinking about.
            </p>
            <ButtonLink href="/about" variant="outline" size="lg">Read our story</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
