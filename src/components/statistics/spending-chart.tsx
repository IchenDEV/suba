"use client";
import { useState } from "react";
import { AreaChart, Area, LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassTabs } from "@/components/glass/glass-tabs";

const MOCK_MONTHLY = [
  { month: "2025-10", 影音: 800, AI: 1200, 工具: 500, 云服务: 300, 其他: 200 },
  { month: "2025-11", 影音: 850, AI: 1200, 工具: 520, 云服务: 300, 其他: 180 },
  { month: "2025-12", 影音: 800, AI: 1250, 工具: 500, 云服务: 350, 其他: 200 },
  { month: "2026-01", 影音: 900, AI: 1300, 工具: 550, 云服务: 300, 其他: 220 },
  { month: "2026-02", 影音: 850, AI: 1400, 工具: 500, 云服务: 320, 其他: 200 },
  { month: "2026-03", 影音: 900, AI: 1500, 工具: 530, 云服务: 350, 其他: 250 },
];

const COLORS = ["#AF52DE", "#34C759", "#007AFF", "#5AC8FA", "#8E8E93"];
const CATEGORIES = ["影音", "AI", "工具", "云服务", "其他"];

export function SpendingChart() {
  const [mode, setMode] = useState("stacked");

  return (
    <GlassPanel className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium">支出趋势</h3>
        <GlassTabs tabs={[{ id: "stacked", label: "分类堆叠" }, { id: "line", label: "总额折线" }]} activeTab={mode} onChange={setMode} />
      </div>
      <ResponsiveContainer width="100%" height={280}>
        {mode === "stacked" ? (
          <AreaChart data={MOCK_MONTHLY}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "rgba(0,0,0,0.8)", border: "none", borderRadius: 8, color: "#fff" }} />
            {CATEGORIES.map((cat, i) => (
              <Area key={cat} type="monotone" dataKey={cat} stackId="1" stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.4} />
            ))}
          </AreaChart>
        ) : (
          <LineChart data={MOCK_MONTHLY.map(d => ({ month: d.month, total: Object.values(d).slice(1).reduce((a: number, b) => a + (b as number), 0) }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "rgba(0,0,0,0.8)", border: "none", borderRadius: 8, color: "#fff" }} />
            <Line type="monotone" dataKey="total" stroke="var(--accent)" strokeWidth={2} dot={{ fill: "var(--accent)", r: 4 }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </GlassPanel>
  );
}
