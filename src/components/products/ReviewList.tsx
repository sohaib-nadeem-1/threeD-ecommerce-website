import { Star } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { getReviews } from "@/data/reviews";
import { cn, formatCount } from "@/lib/utils";
import type { Product } from "@/types";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden className={cn("size-4", n <= rating ? "fill-white text-white" : "text-white/30")} />
      ))}
    </span>
  );
}

export function ReviewList({ product }: { product: Product }) {
  return (
    <section aria-labelledby="reviews" className="shell flex flex-col gap-10 border-t border-line py-16 md:py-24 lg:flex-row lg:gap-16">
      <div className="flex flex-col gap-3 lg:w-1/3">
        <h2 id="reviews" className="type-title text-4xl md:text-5xl">Reviews</h2>
        <p className="type-hero mt-4 text-8xl text-white">
          <Counter value={product.rating} decimals={1} />
        </p>
        <p className="text-mute">Average of {formatCount(product.reviewCount)} ratings</p>
        <p className="max-w-xs text-sm text-mute">Ratings and reviews are sample content for this demo store.</p>
      </div>
      <ul className="flex-1">
        {getReviews(product).map((review) => (
          <li key={review.id} className="flex flex-col gap-3 border-b border-white/10 py-7 first:pt-0">
            <Stars rating={review.rating} />
            <h3 className="text-xl font-semibold">{review.title}</h3>
            <p className="max-w-2xl leading-relaxed text-silver">{review.body}</p>
            <p className="text-sm text-mute">
              {review.author}, {dateFormat.format(new Date(review.date))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
