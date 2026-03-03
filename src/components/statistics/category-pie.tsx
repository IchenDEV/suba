"use client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { GlassPanel } from "@/components/glass/glass-panel";

const MOCK = [
  { name: "影音", value: 900, color: "#AF52DE" },
  { name: "AI", value: 1500, color: "#34C759" },
  { name: "工具", value: 530, color: "#007AFF" },
  { name: "云服务", value: 350, color: "#5AC8FA" },
  { name: "其他", value: 250, color: "#8E8E93" },
];

export function CategoryPie() {
  const total = MOCK.reduce((s, d) => s + d.value, 0);
  return (
    <GlassPanel className="p-5">
      <h3 className="font-medium mb-4">分类占比</h3>
      <div className="flex items-center gap-6">
        <div className="relative w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={MOCK} innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {MOCK.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "rgba(0,0,0,0.8)", border: "none", borderRadius: 8, color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold">¥{total}</span>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {MOCK.map(item => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                <span>{item.name}</span>
              </div>
              <span style={{ color: "var(--text-secondary)" }}>{Math.round(item.value / total * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
    </GlassPanel>
  );
}
