"use client";

import { clsx } from "clsx";

interface Tab {
  id: string;
  label: string;
}

interface GlassTabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
}

export function GlassTabs({ tabs, activeTab, onChange }: GlassTabsProps) {
  return (
    <div
      className="inline-flex p-1 gap-1 rounded-full"
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={clsx(
            "px-4 py-2 rounded-full text-sm font-medium",
            "transition-all duration-[var(--duration-normal)] ease-[var(--spring-smooth)]"
          )}
          style={{
            background: activeTab === tab.id ? "var(--glass-bg-hover)" : "transparent",
            color: "var(--text-primary)",
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
