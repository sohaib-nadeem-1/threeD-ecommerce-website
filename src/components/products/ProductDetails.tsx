import { ProductImage } from "@/components/ui/ProductImage";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/types";

export function ProductHighlights({ product }: { product: Product }) {
  return (
    <section aria-label="Highlights" className="border-y border-line bg-graphite">
      <div className="shell flex flex-col items-center gap-10 py-16 md:py-24 lg:flex-row lg:gap-20">
        <Reveal className="w-full lg:w-1/2">
          <div className="stage relative aspect-[5/4] overflow-hidden rounded-[4px]">
            <ProductImage product={product} view={4} sizes="(max-width: 1024px) 92vw, 48vw" className="object-cover" />
          </div>
        </Reveal>
        <ul className="flex flex-1 flex-col">
          {product.highlights.map((highlight) => (
            <li key={highlight.title} className="flex flex-col gap-2 border-b border-white/10 py-7 first:pt-0 last:border-0">
              <h2 className="type-title text-2xl md:text-4xl">{highlight.title}</h2>
              <p className="text-lg text-mute">{highlight.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SpecTable({ product }: { product: Product }) {
  return (
    <section aria-labelledby="specs" className="shell flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:gap-16">
      <h2 id="specs" className="type-title text-4xl md:text-5xl lg:w-1/3">Specifications</h2>
      <dl className="flex-1 border-t border-white/15">
        {product.specs.map((spec) => (
          <div key={spec.label} className="flex flex-col gap-1 border-b border-white/10 py-4 sm:flex-row sm:gap-6">
            <dt className="text-mute sm:w-56">{spec.label}</dt>
            <dd className="flex-1 font-medium text-white">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
