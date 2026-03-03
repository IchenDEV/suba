"use client";

import { clsx } from "clsx";

interface GlassToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
}

export function GlassToggle({
  checked,
  onChange,
  disabled,
  label,
}: GlassToggleProps) {
  return (
    <label
      className={clsx(
        "inline-flex items-center gap-2 cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative w-10 h-6 rounded-full transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        )}
        style={{
          background: checked ? "var(--accent)" : "var(--glass-bg)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <span
          className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]"
          style={{ left: checked ? "calc(100% - 18px)" : "4px" }}
        />
      </button>
      {label && (
        <span className="text-[var(--text-primary)] text-sm">{label}</span>
      )}
    </label>
  );
}
