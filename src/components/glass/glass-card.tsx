"use client";

import { clsx } from "clsx";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  onClick,
  hover = true,
}: GlassCardProps) {
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") e.currentTarget.click();
            }
          : undefined
      }
      className={clsx(
        "p-4 cursor-default",
        hover && "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)] hover:translate-y-[-1px]",
        onClick && "cursor-pointer",
        className
      )}
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        boxShadow: "var(--glass-shadow-soft)",
        borderRadius: "var(--glass-radius-md)",
      }}
      onMouseEnter={(e) => {
        if (hover) {
          e.currentTarget.style.background = "var(--glass-bg-hover)";
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          e.currentTarget.style.background = "var(--glass-bg)";
        }
      }}
    >
      {children}
    </div>
  );
}
