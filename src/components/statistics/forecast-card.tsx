"use client";
import { GlassPanel } from "@/components/glass/glass-panel";

export function ForecastCard() {
  return (
    <GlassPanel className="p-5">
      <h3 className="font-medium mb-4">支出预测</h3>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>下月预测</span>
          <span className="font-semibold">¥3,680</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>下季预测</span>
          <span className="font-semibold">¥10,800</span>
        </div>
        <p className="text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>基于近 6 个月数据线性回归预测</p>
      </div>
    </GlassPanel>
  );
}
