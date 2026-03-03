"use client";
import { GlassCard } from "@/components/glass/glass-card";
import { SpendingChart } from "@/components/statistics/spending-chart";
import { CategoryPie } from "@/components/statistics/category-pie";
import { TrendComparison } from "@/components/statistics/trend-comparison";
import { ForecastCard } from "@/components/statistics/forecast-card";

export default function StatisticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">数据统计</h1>

      {/* Top metrics */}
      <div className="grid grid-cols-4 gap-4">
        <GlassCard><div className="p-4"><p className="text-xs" style={{ color: "var(--text-tertiary)" }}>本月总支出</p><p className="text-xl font-bold mt-1">¥3,530</p></div></GlassCard>
        <GlassCard><div className="p-4"><p className="text-xs" style={{ color: "var(--text-tertiary)" }}>环比</p><p className="text-xl font-bold mt-1 text-green-400">+8.2%</p></div></GlassCard>
        <GlassCard><div className="p-4"><p className="text-xs" style={{ color: "var(--text-tertiary)" }}>同比</p><p className="text-xl font-bold mt-1 text-red-400">-2.1%</p></div></GlassCard>
        <GlassCard><div className="p-4"><p className="text-xs" style={{ color: "var(--text-tertiary)" }}>日均</p><p className="text-xl font-bold mt-1">¥117.67</p></div></GlassCard>
      </div>

      <SpendingChart />

      <div className="grid grid-cols-2 gap-4">
        <CategoryPie />
        <TrendComparison />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <ForecastCard />
      </div>
    </div>
  );
}
