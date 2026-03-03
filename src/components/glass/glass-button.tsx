"use client";

import { clsx } from "clsx";

type ButtonVariant = "default" | "accent" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface GlassButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export function GlassButton({
  children,
  className,
  variant = "default",
  size = "md",
  onClick,
  disabled,
  type = "button",
}: GlassButtonProps) {
  const isGhost = variant === "ghost";
  const bg =
    variant === "accent"
      ? "var(--accent)"
      : variant === "danger"
        ? "var(--color-danger)"
        : isGhost
          ? "transparent"
          : "var(--glass-bg)";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "rounded-[var(--glass-radius-sm)] font-medium transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        sizeClasses[size],
        !isGhost && "hover:opacity-90 active:opacity-95",
        className
      )}
      style={{
        backdropFilter: isGhost ? "none" : "blur(16px)",
        WebkitBackdropFilter: isGhost ? "none" : "blur(16px)",
        background: bg,
        border: isGhost ? "1px solid var(--glass-border)" : "1px solid transparent",
        boxShadow: isGhost ? "none" : "var(--glass-shadow-soft)",
      }}
    >
      {children}
    </button>
  );
}
