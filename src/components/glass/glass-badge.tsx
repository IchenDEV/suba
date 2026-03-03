"use client";

import { clsx } from "clsx";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";

interface GlassBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantColors: Record<BadgeVariant, string> = {
  default: "var(--glass-bg)",
  success: "rgba(52, 199, 89, 0.3)",
  warning: "rgba(255, 149, 0, 0.3)",
  danger: "rgba(255, 59, 48, 0.3)",
  info: "rgba(90, 200, 250, 0.3)",
};

export function GlassBadge({
  children,
  variant = "default",
  className,
}: GlassBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
        className
      )}
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: variantColors[variant],
        border: "1px solid var(--glass-border)",
      }}
    >
      {children}
    </span>
  );
}
