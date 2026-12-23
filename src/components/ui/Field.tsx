import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const control = (error?: string) =>
  cn(
    "h-14 w-full rounded-[3px] border bg-graphite px-4 text-base text-white transition-colors placeholder:text-[#6f7685] hover:border-white/35 focus:border-volt focus:outline-none",
    error ? "border-alert" : "border-white/15",
  );

function FieldShell({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-silver">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  );
}

type Common = { id: string; label: string; error?: string; className?: string };

export function TextField({
  id,
  label,
  error,
  className,
  ...rest
}: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={control(error)}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  className,
  children,
  ...rest
}: Common & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <select
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={control(error)}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}
