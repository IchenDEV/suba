"use client";

import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { GlassPanel } from "@/components/glass/glass-panel";

// Mock data for now - will be replaced with real data
const MOCK_DATA = [
  { month: "10月", amount: 2100 },
  { month: "11月", amount: 2350 },
  { month: "12月", amount: 2200 },
  { month: "1月", amount: 2500 },
  { month: "2月", amount: 2380 },
  { month: "3月", amount: 2680 },
];

export function SpendingSparkline() {
  return (
    <GlassPanel className="p-5">
      <h3 className="text-sm font-medium mb-4" style={{ color: "var(--text-secondary)" }}>近 6 个月支出趋势</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={MOCK_DATA}>
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "rgba(0,0,0,0.7)", border: "none", borderRadius: 8, color: "#fff" }} />
          <Area type="monotone" dataKey="amount" stroke="var(--accent)" fill="url(#colorAmount)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </GlassPanel>
  );
}
