import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { bestSellers } from "@/data/products";

export function BestSellers() {
  const [lead, ...rest] = bestSellers;
  return (
    <section aria-labelledby="best-title" className="shell py-20 md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
        <Reveal from="left">
          <h2 id="best-title" className="type-title text-[clamp(2.4rem,6vw,6rem)]">Best sellers</h2>
        </Reveal>
        <ButtonLink href="/shop?sort=popular" variant="outline">See everything</ButtonLink>
      </div>
      <div className="flex flex-col gap-x-5 gap-y-10 lg:flex-row">
        <div className="lg:w-[46%]">
          <ProductCard product={lead} large />
        </div>
        <div className="flex flex-1 flex-wrap gap-x-5 gap-y-10">
          {rest.map((product) => (
            <div key={product.id} className="w-full sm:w-[calc(50%-0.625rem)]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
