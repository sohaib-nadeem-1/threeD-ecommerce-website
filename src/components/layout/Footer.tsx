import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";

const columns = [
  { title: "Shop", links: categories.slice(0, 4).map((c) => ({ label: c.name, href: `/shop?category=${c.id}` })) },
  { title: "More", links: categories.slice(4).map((c) => ({ label: c.name, href: `/shop?category=${c.id}` })) },
  {
    title: "Your account",
    links: [
      { label: "Shopping bag", href: "/cart" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Last order", href: "/order-confirmation" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
      { label: "All categories", href: "/categories" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-graphite">
      <div className="shell flex flex-col gap-14 pt-16 md:pt-24">
        <div className="flex flex-wrap gap-x-8 gap-y-12">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="min-w-36 flex-1">
              <h2 className="mb-5 text-base font-semibold">{column.title}</h2>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-mute transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="max-w-lg text-sm text-mute">
          NEXORA is a fictional brand and this is a demo store. Nothing here is for sale, and no payment is ever taken.
        </p>
      </div>
      <div className="flex justify-center pt-10" aria-hidden>
        <Logo className="-mb-[0.2em] text-[20.5vw] leading-none text-white" />
      </div>
    </footer>
  );
}
