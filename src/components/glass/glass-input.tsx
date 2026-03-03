"use client";

import { clsx } from "clsx";

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function GlassInput({ className, ...props }: GlassInputProps) {
  return (
    <input
      className={clsx(
        "w-full px-4 py-2 rounded-[var(--glass-radius-sm)] text-[var(--text-primary)]",
        "placeholder:text-[var(--text-tertiary)]",
        "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
        "focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-transparent",
        className
      )}
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
      }}
      {...props}
    />
  );
}
