"use client";

import { clsx } from "clsx";

interface GlassProgressProps {
  value: number;
  className?: string;
  color?: "default" | "success" | "warning" | "danger";
}

export function GlassProgress({
  value,
  className,
  color,
}: GlassProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const resolvedColor =
    color ??
    (clamped >= 70 ? "success" : clamped >= 40 ? "warning" : "danger");
  const fillColor =
    resolvedColor === "success"
      ? "var(--color-success)"
      : resolvedColor === "warning"
        ? "var(--color-warning)"
        : resolvedColor === "danger"
          ? "var(--color-danger)"
          : "var(--accent)";

  return (
    <div
      className={clsx(
        "h-2 rounded-full overflow-hidden",
        "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
        className
      )}
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
      }}
    >
      <div
        className="h-full rounded-full transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]"
        style={{
          width: `${clamped}%`,
          background: fillColor,
        }}
      />
    </div>
  );
}
