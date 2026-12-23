import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { categories } from "@/data/categories";
import { shopLinks } from "@/data/navigation";
import { getProductBySlug } from "@/data/products";

export type MenuId = "shop" | "categories";

function ShopMenu({ onNavigate }: { onNavigate: () => void }) {
  const feature = getProductBySlug("nexora-n1-pro")!;
  return (
    <div className="flex gap-12">
      <ul className="flex flex-1 flex-col">
        {shopLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="group flex items-baseline justify-between border-b border-white/10 py-4"
            >
              <span className="type-wide text-2xl font-semibold text-white transition-transform duration-500 ease-lux group-hover:translate-x-3">
                {link.label}
              </span>
              <span className="text-sm text-mute">{link.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={`/product/${feature.slug}`}
        onClick={onNavigate}
        className="stage group relative hidden w-[34%] overflow-hidden rounded-[4px] lg:block"
      >
        <ProductImage
          product={feature}
          view={2}
          sizes="30vw"
          decorative
          className="scale-110 transition-transform duration-700 ease-lux group-hover:scale-125"
        />
        <span className="absolute bottom-4 left-5 font-semibold text-white">{feature.name}</span>
      </Link>
    </div>
  );
}

function CategoriesMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <ul className="flex flex-wrap gap-x-2 gap-y-2">
      {categories.map((category) => (
        <li key={category.id} className="basis-[calc(25%-0.375rem)]">
          <Link
            href={`/shop?category=${category.id}`}
            onClick={onNavigate}
            className="group flex items-center gap-4 rounded-[4px] p-2 pr-4 transition-colors hover:bg-white/8"
          >
            <span className="relative size-20 shrink-0">
              <ProductImage
                product={getProductBySlug(category.heroSlug)!}
                sizes="80px"
                decorative
                className="transition-transform duration-500 ease-lux group-hover:scale-115 group-hover:-rotate-6"
              />
            </span>
            <span className="text-lg font-semibold text-white">{category.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function NavMenu({ menu, onNavigate }: { menu: MenuId; onNavigate: () => void }) {
  return menu === "shop" ? (
    <ShopMenu onNavigate={onNavigate} />
  ) : (
    <CategoriesMenu onNavigate={onNavigate} />
  );
}
