"use client";
import { useState, useEffect } from "react";
import { AppearanceSection } from "@/components/settings/appearance-section";
import { CurrencySection } from "@/components/settings/currency-section";
import { CategorySection } from "@/components/settings/category-section";
import { ReminderSection } from "@/components/settings/reminder-section";
import { AIProviderSection } from "@/components/settings/ai-provider-section";
import { DataSection } from "@/components/settings/data-section";
import { GlassPanel } from "@/components/glass/glass-panel";
import { getCategories } from "@/lib/commands";
import type { Category } from "@/lib/types";

export default function SettingsPage() {
  const [theme, setTheme] = useState("auto");
  const [accentColor, setAccentColor] = useState("#007AFF");
  const [bgPreset, setBgPreset] = useState("aurora");
  const [currency, setCurrency] = useState("CNY");
  const [reminderDays, setReminderDays] = useState(3);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">设置</h1>
      <AppearanceSection theme={theme} accentColor={accentColor} bgPreset={bgPreset} onThemeChange={setTheme} onAccentChange={setAccentColor} onBgChange={setBgPreset} />
      <CurrencySection currency={currency} onCurrencyChange={setCurrency} />
      <CategorySection categories={categories} />
      <ReminderSection defaultDays={reminderDays} onDefaultDaysChange={setReminderDays} />
      <AIProviderSection />
      <DataSection />
      <GlassPanel className="p-5 space-y-2">
        <h2 className="font-semibold text-lg">关于</h2>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Suba v0.1.0</p>
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>使用 Tauri + Next.js + Rust 构建</p>
      </GlassPanel>
    </div>
  );
}
