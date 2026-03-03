"use client";
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { GlassPanel } from "@/components/glass/glass-panel";

const MOCK = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  openai: Math.random() * 5,
  anthropic: Math.random() * 8,
}));

export function UsageTimeline() {
  return (
    <GlassPanel className="p-5">
      <h3 className="text-sm font-medium mb-4" style={{ color: "var(--text-secondary)" }}>用量趋势 (近 30 天)</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={MOCK}>
          <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "rgba(0,0,0,0.7)", border: "none", borderRadius: 8, color: "#fff" }} />
          <Line type="monotone" dataKey="openai" stroke="#10A37F" strokeWidth={2} dot={false} name="OpenAI" />
          <Line type="monotone" dataKey="anthropic" stroke="#8B5CF6" strokeWidth={2} dot={false} name="Anthropic" />
        </LineChart>
      </ResponsiveContainer>
    </GlassPanel>
  );
}
