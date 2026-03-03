"use client";

import { clsx } from "clsx";

interface GlassSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
  className?: string;
}

export function GlassSelect({
  children,
  className,
  ...props
}: GlassSelectProps) {
  return (
    <select
      className={clsx(
        "w-full px-4 py-2 rounded-[var(--glass-radius-sm)] text-[var(--text-primary)] appearance-none cursor-pointer",
        "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
        "focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2",
        className
      )}
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
      }}
      {...props}
    >
      {children}
    </select>
  );
}
