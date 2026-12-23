import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline";
type Size = "md" | "lg";

const base =
  "seam inline-flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-45";

const variants: Record<Variant, string> = {
  solid: "bg-white text-ink hover:bg-silver",
  outline: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

const sizes: Record<Size, string> = {
  md: "h-11 min-h-11 rounded-[3px] px-5 text-sm",
  lg: "h-14 min-h-14 rounded-[3px] px-8 text-base",
};

export const buttonClass = (variant: Variant = "solid", size: Size = "md", className?: string) =>
  cn(base, variants[variant], sizes[size], className);

interface Shared {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...rest
}: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  href,
  children,
  onClick,
}: Shared & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
