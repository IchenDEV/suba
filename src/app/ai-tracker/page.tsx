"use client";
import { ProviderCard } from "@/components/ai-tracker/provider-card";
import { UsageTimeline } from "@/components/ai-tracker/usage-timeline";
import { GlassButton } from "@/components/glass/glass-button";
import { Plus } from "lucide-react";

export default function AITrackerPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">AI 额度追踪</h1>
        <GlassButton variant="accent"><Plus size={16} className="mr-1" /> 添加 Provider</GlassButton>
      </div>
      <div className="space-y-4">
        <ProviderCard name="OpenAI" icon="🤖" tokensUsed={5000000} tokensLimit={10000000} costUsd={34.20} budgetUsd={50} resetDays={28} status="configured" />
        <ProviderCard name="Anthropic" icon="🧠" tokensUsed={2400000} tokensLimit={3000000} costUsd={170} budgetUsd={200} resetDays={4} status="configured" />
        <ProviderCard name="GitHub Copilot" icon="📊" tokensUsed={0} tokensLimit={0} costUsd={0} budgetUsd={0} resetDays={0} status="unconfigured" />
      </div>
      <UsageTimeline />
    </div>
  );
}
