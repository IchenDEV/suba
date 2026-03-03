"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassProgress } from "@/components/glass/glass-progress";
import { GlassBadge } from "@/components/glass/glass-badge";

interface Props {
  name: string;
  icon: string;
  tokensUsed: number;
  tokensLimit: number;
  costUsd: number;
  budgetUsd: number;
  resetDays: number;
  status: "configured" | "error" | "unconfigured";
}

export function ProviderCard({ name, icon, tokensUsed, tokensLimit, costUsd, budgetUsd, resetDays, status }: Props) {
  const pct = tokensLimit > 0 ? (tokensUsed / tokensLimit) * 100 : 0;
  return (
    <GlassPanel className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-semibold text-lg">{name}</h3>
        </div>
        <GlassBadge variant={status === "configured" ? "success" : status === "error" ? "danger" : "default"}>
          {status === "configured" ? "已配置 ✓" : status === "error" ? "错误" : "未配置"}
        </GlassBadge>
      </div>
      {status === "configured" && (
        <>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span style={{ color: "var(--text-secondary)" }}>用量</span>
                <span>{(tokensUsed / 1000000).toFixed(1)}M / {(tokensLimit / 1000000).toFixed(1)}M tokens</span>
              </div>
              <GlassProgress value={pct} />
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: "var(--text-secondary)" }}>费用</span>
              <span>${costUsd.toFixed(2)} / ${budgetUsd.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span style={{ color: "var(--text-secondary)" }}>重置</span>
              <span>{resetDays} 天后</span>
            </div>
          </div>
        </>
      )}
    </GlassPanel>
  );
}
