"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassTabs } from "@/components/glass/glass-tabs";

const ACCENT_COLORS = [
  { id: "blue", color: "#007AFF" },
  { id: "purple", color: "#AF52DE" },
  { id: "pink", color: "#FF2D55" },
  { id: "orange", color: "#FF9500" },
  { id: "green", color: "#34C759" },
  { id: "red", color: "#FF3B30" },
  { id: "yellow", color: "#FFCC00" },
];

const BG_PRESETS = [
  { id: "aurora", label: "Aurora", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)" },
  { id: "ocean", label: "Ocean", gradient: "linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)" },
  { id: "sunset", label: "Sunset", gradient: "linear-gradient(135deg, #ee9ca7 0%, #ffdde1 50%, #f6d365 100%)" },
  { id: "forest", label: "Forest", gradient: "linear-gradient(135deg, #134E5E 0%, #71B280 50%, #D4FC79 100%)" },
];

interface Props {
  theme: string;
  accentColor: string;
  bgPreset: string;
  onThemeChange: (v: string) => void;
  onAccentChange: (v: string) => void;
  onBgChange: (v: string) => void;
}

export function AppearanceSection({ theme, accentColor, bgPreset, onThemeChange, onAccentChange, onBgChange }: Props) {
  return (
    <GlassPanel className="p-5 space-y-5">
      <h2 className="font-semibold text-lg">外观</h2>

      <div className="flex items-center justify-between">
        <span className="text-sm">主题</span>
        <GlassTabs tabs={[{ id: "light", label: "浅色" }, { id: "dark", label: "深色" }, { id: "auto", label: "跟随系统" }]} activeTab={theme} onChange={onThemeChange} />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm">强调色</span>
        <div className="flex gap-2">
          {ACCENT_COLORS.map(c => (
            <button key={c.id} onClick={() => onAccentChange(c.color)}
              className="w-7 h-7 rounded-full border-2 transition-transform"
              style={{ background: c.color, borderColor: accentColor === c.color ? "#fff" : "transparent", transform: accentColor === c.color ? "scale(1.2)" : "scale(1)" }}
            />
          ))}
        </div>
      </div>

      <div>
        <span className="text-sm block mb-2">背景风格</span>
        <div className="flex gap-3">
          {BG_PRESETS.map(p => (
            <button key={p.id} onClick={() => onBgChange(p.id)}
              className="w-16 h-10 rounded-lg border-2 transition-transform"
              style={{ background: p.gradient, borderColor: bgPreset === p.id ? "#fff" : "transparent", transform: bgPreset === p.id ? "scale(1.1)" : "scale(1)" }}
              title={p.label}
            />
          ))}
        </div>
      </div>
    </GlassPanel>
  );
}
