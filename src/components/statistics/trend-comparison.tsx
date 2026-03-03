"use client";
import { GlassPanel } from "@/components/glass/glass-panel";

const DATA = [
  { label: "月付", pct: 65, color: "var(--accent)" },
  { label: "年付", pct: 25, color: "var(--color-success)" },
  { label: "季付", pct: 7, color: "var(--color-warning)" },
  { label: "终身", pct: 3, color: "var(--color-info)" },
];

export function TrendComparison() {
  return (
    <GlassPanel className="p-5">
      <h3 className="font-medium mb-4">计费周期分布</h3>
      <div className="space-y-3">
        {DATA.map(d => (
          <div key={d.label} className="flex items-center gap-3">
            <span className="text-sm w-10">{d.label}</span>
            <div className="flex-1 h-6 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${d.pct}%`, background: d.color }} />
            </div>
            <span className="text-sm w-10 text-right">{d.pct}%</span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
