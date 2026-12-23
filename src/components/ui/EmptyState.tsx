import type { ReactNode } from "react";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-5 border-t border-line py-14 md:py-20">
      <h2 className="type-title text-3xl md:text-5xl">{title}</h2>
      <p className="max-w-md text-mute">{body}</p>
      {action}
    </div>
  );
}
