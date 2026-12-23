import type { Metadata } from "next";
import { Figures } from "@/components/about/Figures";
import { ParallaxImage } from "@/components/about/ParallaxImage";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "About us",
  description: "Why every NEXORA product carries one line of light.",
};

const principles = [
  { title: "One line of light", body: "Every NEXORA product carries a single thin seam that glows. It tells you the device is awake, and it is the only decoration we allow." },
  { title: "Finish the inside", body: "Boards are laid out to be read, screws are standard, and batteries lift out. Someone will open it one day. It should make sense when they do." },
  { title: "Fewer, for longer", body: "We would rather improve a product for seven years than replace it every spring. A new model has to earn its place in the range." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Made under two lights">
        <p>One blue, one violet. Every prototype is judged beneath them before it leaves the studio.</p>
      </PageHeader>

      <div className="shell flex flex-col gap-5 lg:flex-row">
        <ParallaxImage product={getProductBySlug("lumen-r")!} view={1} className="aspect-[4/3] lg:aspect-auto lg:h-[40rem] lg:w-[62%]" />
        <ParallaxImage product={getProductBySlug("pulse-orb")!} view={4} className="aspect-[4/3] lg:aspect-auto lg:h-[40rem] lg:flex-1" />
      </div>

      <section aria-label="What we believe" className="shell py-20 md:py-32">
        <ul className="flex flex-col">
          {principles.map((principle) => (
            <li key={principle.title} className="flex flex-col gap-4 border-t border-white/15 py-10 md:flex-row md:gap-16 md:py-14">
              <h2 className="type-title text-4xl md:w-1/2 md:text-6xl">{principle.title}</h2>
              <p className="max-w-xl flex-1 text-lg leading-relaxed text-silver">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="In numbers" className="shell pb-20 md:pb-32">
        <Figures />
      </section>

      <section className="border-t border-line bg-graphite">
        <div className="shell flex flex-col items-start gap-8 py-20 md:flex-row md:items-end md:justify-between md:py-28">
          <h2 className="type-title max-w-3xl text-4xl md:text-6xl">See what came out of the studio</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/shop" size="lg">Browse the shop</ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">Contact us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
