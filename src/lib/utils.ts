import type { Product } from "@/types";

export const cn = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");

const priceFormat = (digits: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
const whole = priceFormat(0);
const withCents = priceFormat(2);

/** $449 for whole amounts, $419.10 otherwise. */
export const formatPrice = (value: number) =>
  (Number.isInteger(value) ? whole : withCents).format(value);

export const formatCount = (value: number) => value.toLocaleString("en-US");

export const discountPercent = (product: Product) =>
  Math.round((1 - product.price / product.originalPrice) * 100);

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

export const IMAGE_VIEWS = [1, 2, 3, 4] as const;
export type ImageView = (typeof IMAGE_VIEWS)[number];

/** Path to a studio render. Views: 1 hero, 2 reverse, 3 profile, 4 detail. */
export const productImage = (
  product: Product,
  view: ImageView = 1,
  colorId: string = product.colors[0].id,
) => `/products/${product.slug}/${colorId}-${view}.webp`;
