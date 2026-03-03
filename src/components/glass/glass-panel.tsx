"use client";

import { clsx } from "clsx";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({ children, className }: GlassPanelProps) {
  return (
    <div
      className={clsx("p-4", className)}
      style={{
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        boxShadow: "var(--glass-shadow-medium)",
        borderRadius: "var(--glass-radius-lg)",
      }}
    >
      {children}
    </div>
  );
}
