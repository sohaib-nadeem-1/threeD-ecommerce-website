import { Counter } from "@/components/ui/Counter";

const figures = [
  { value: 18, label: "products in the range, and no plans for thirty" },
  { value: 7, label: "years of updates for every device with a processor" },
  { value: 100, suffix: "%", label: "of batteries replaceable with one screwdriver" },
];

export function Figures() {
  return (
    <ul className="flex flex-col gap-12 md:flex-row md:gap-8">
      {figures.map((figure) => (
        <li key={figure.label} className="flex flex-1 flex-col gap-3 border-t border-white/20 pt-6">
          <span className="type-hero text-[clamp(4.5rem,9vw,9rem)] text-white">
            <Counter value={figure.value} />
            {figure.suffix}
          </span>
          <span className="max-w-64 text-mute">{figure.label}</span>
        </li>
      ))}
    </ul>
  );
}
