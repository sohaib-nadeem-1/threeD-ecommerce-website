import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Radio button drawn as a selectable panel. */
export function ChoiceCard({
  name,
  value,
  checked,
  onSelect,
  title,
  note,
  aside,
  icon,
  className,
}: {
  name: string;
  value: string;
  checked: boolean;
  onSelect: () => void;
  title: string;
  note: string;
  aside?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "seam flex cursor-pointer items-center gap-4 overflow-hidden rounded-[3px] border p-4 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-volt md:p-5",
        checked ? "border-white/70 bg-white/8" : "border-white/15 hover:border-white/40",
        className,
      )}
      data-active={checked}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onSelect} className="sr-only" />
      {icon && <span className={cn("transition-colors", checked ? "text-white" : "text-mute")}>{icon}</span>}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-semibold text-white">{title}</span>
        <span className="text-sm text-mute">{note}</span>
      </span>
      {aside && <span className="font-semibold text-white">{aside}</span>}
    </label>
  );
}
