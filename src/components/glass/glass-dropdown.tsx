"use client";

import { useState, useRef, useEffect } from "react";
import { clsx } from "clsx";

interface DropdownItem {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
}

interface GlassDropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  className?: string;
}

export function GlassDropdown({
  trigger,
  items,
  className,
}: GlassDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  return (
    <div ref={ref} className={clsx("relative inline-block", className)}>
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          className="absolute top-full left-0 mt-2 min-w-[160px] py-1 rounded-[var(--glass-radius-md)] z-50"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            boxShadow: "var(--glass-shadow-medium)",
          }}
        >
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                item.onClick();
                setOpen(false);
              }}
              className={clsx(
                "w-full flex items-center gap-2 px-4 py-2 text-left text-sm text-[var(--text-primary)]",
                "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]",
                "hover:bg-[var(--glass-bg-hover)]"
              )}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
