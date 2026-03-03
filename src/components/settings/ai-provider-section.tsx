"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassButton } from "@/components/glass/glass-button";
import { Plus } from "lucide-react";

export function AIProviderSection() {
  return (
    <GlassPanel className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-lg">AI 额度追踪</h2>
        <GlassButton variant="ghost" size="sm"><Plus size={14} className="mr-1" /> 添加 Provider</GlassButton>
      </div>
      <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>尚未配置任何 AI Provider。前往 AI 追踪页面添加。</p>
    </GlassPanel>
  );
}
