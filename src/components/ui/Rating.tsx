import { Star } from "lucide-react";
import { formatCount } from "@/lib/utils";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-silver">
      <Star className="size-3.5 fill-white text-white" aria-hidden />
      <span className="font-semibold text-white">
        <span className="sr-only">Rated </span>
        {value.toFixed(1)}
      </span>
      {count !== undefined && <span className="text-mute">({formatCount(count)})</span>}
    </span>
  );
}
