import type { Product, Review } from "@/types";

/** Placeholder reviews. The product page labels them as sample content. */
const pool: Omit<Review, "id">[] = [
  { author: "Sample reviewer A", rating: 5, title: "Better in person", body: "The finish is the first thing you notice and the weight is the second. Set-up took about four minutes.", date: "2026-11-28" },
  { author: "Sample reviewer B", rating: 5, title: "Replaced two things on my desk", body: "Bought it for one job and ended up using it for everything. Battery claims have held up so far.", date: "2026-11-14" },
  { author: "Sample reviewer C", rating: 4, title: "Very close to perfect", body: "Build quality is excellent. I would have liked a longer cable in the box, which is a small complaint.", date: "2026-10-30" },
  { author: "Sample reviewer D", rating: 5, title: "Quietly excellent", body: "It does what it says and stays out of the way. Three weeks in and I have stopped thinking about it.", date: "2026-10-19" },
  { author: "Sample reviewer E", rating: 4, title: "Worth the wait", body: "Delivery was quick and the packaging has no plastic. Knocked off a star because my colour was out of stock.", date: "2026-10-02" },
];

export function getReviews(product: Product): Review[] {
  const offset = Number(product.id.slice(-3)) % pool.length;
  return [0, 1, 2].map((step) => ({
    ...pool[(offset + step) % pool.length],
    id: `${product.id}-r${step}`,
  }));
}
