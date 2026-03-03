"use client";

import { useState } from "react";
import { clsx } from "clsx";

type TooltipPosition = "top" | "bottom" | "left" | "right";

interface GlassTooltipProps {
  content: string;
  children: React.ReactNode;
  position?: TooltipPosition;
}

const positionClasses: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

export function GlassTooltip({
  content,
  children,
  position = "top",
}: GlassTooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          role="tooltip"
          className={clsx(
            "absolute z-50 px-3 py-2 rounded-[var(--glass-radius-sm)] text-sm text-[var(--text-primary)] whitespace-nowrap",
            "transition-opacity duration-[var(--duration-fast)] ease-[var(--spring-smooth)]",
            positionClasses[position]
          )}
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            boxShadow: "var(--glass-shadow-medium)",
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
}
