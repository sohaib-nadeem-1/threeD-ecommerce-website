export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", menu: "shop" as const },
  { label: "Categories", href: "/categories", menu: "categories" as const },
  { label: "About", href: "/about" },
];

export const shopLinks = [
  { label: "Everything", note: "All 18 products", href: "/shop" },
  { label: "Most popular", note: "What people buy first", href: "/shop?sort=popular" },
  { label: "Under $300", note: "Small prices, full warranty", href: "/shop?max=300" },
  { label: "Flagships", note: "$1,000 and up", href: "/shop?min=1000&sort=price-desc" },
];
