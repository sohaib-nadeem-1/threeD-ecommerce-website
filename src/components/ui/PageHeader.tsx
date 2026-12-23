import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="shell flex flex-col gap-6 pt-36 pb-12 md:pt-48 md:pb-16 lg:flex-row lg:items-end lg:justify-between">
      <Reveal from="left">
        <h1 className="type-hero text-[clamp(2.75rem,8.5vw,8.5rem)]">{title}</h1>
      </Reveal>
      {children && <div className="max-w-sm pb-2 text-mute">{children}</div>}
    </header>
  );
}
