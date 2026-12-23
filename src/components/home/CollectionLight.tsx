import type { CategoryId } from "@/types";

/** Each collection is lit differently, by something its products actually do. */
export function CollectionLight({ id }: { id: CategoryId }) {
  switch (id) {
    // A single vertical beam, like a screen seen edge-on.
    case "smartphones":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#050a1c]">
          <div className="absolute inset-y-0 left-1/2 w-40 -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(61_123_255/.75),transparent)] transition-transform duration-1000 ease-lux group-hover:scale-x-[2.4]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/70" />
        </div>
      );
    // A horizon that rises as the panel opens.
    case "laptops":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#0b0c10]">
          <div className="absolute inset-x-[-30%] top-[58%] h-[70%] rounded-[50%] border-t border-white/80 bg-[radial-gradient(60%_60%_at_50%_0%,rgb(211_216_227/.38),transparent)] transition-transform duration-1000 ease-lux group-hover:-translate-y-[14%]" />
        </div>
      );
    // Sound leaving the cup.
    case "audio":
      return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#0d0719]">
          {[0, 1.3, 2.6, 3.9].map((delay) => (
            <span
              key={delay}
              className="absolute size-[34rem] rounded-full border border-violet"
              style={{ animation: `sonar 5.2s linear ${-delay}s infinite` }}
            />
          ))}
        </div>
      );
    // A dial with minute marks, turning.
    case "wearables":
      return (
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#08090c]">
          <svg viewBox="0 0 400 400" className="size-[36rem] shrink-0" style={{ animation: "orbit 90s linear infinite" }} aria-hidden>
            <circle cx="200" cy="200" r="170" fill="none" stroke="#d3d8e3" strokeWidth="14" strokeDasharray="1.2 16.6" opacity=".55" />
            <circle cx="200" cy="200" r="186" fill="none" stroke="#3d7bff" strokeWidth="2" strokeDasharray="380 800" />
          </svg>
        </div>
      );
    // Key matrix with a scan passing over it.
    case "gaming":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#07070d]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(154_92_255/.55)_1.5px,transparent_2px)] bg-size-[22px_22px]" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-volt/40 to-transparent" style={{ animation: "sweep 4s linear infinite" }} />
        </div>
      );
    default:
      return <div className="stage absolute inset-0" />;
  }
}
