"use client";

import { GlassCard } from "@/components/glass/glass-card";
import type { Subscription } from "@/lib/types";
import { formatCurrency, monthlyEquivalent, daysUntil } from "@/lib/utils";

interface OverviewCardsProps {
  subscriptions: Subscription[];
  defaultCurrency: string;
}

export function OverviewCards({ subscriptions, defaultCurrency }: OverviewCardsProps) {
  const active = subscriptions.filter(s => !s.is_archived);
  const monthlyTotal = active.reduce((sum, s) => sum + monthlyEquivalent(s.amount, s.billing_cycle, s.custom_cycle_days ?? undefined), 0);
  const yearlyTotal = monthlyTotal * 12;
  const expiringSoon = active.filter(s => s.next_renewal_date && daysUntil(s.next_renewal_date) <= 30).length;

  return (
    <div className="grid grid-cols-3 gap-4">
      <GlassCard>
        <div className="p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>月度支出</p>
          <p className="text-2xl font-bold mt-1">{formatCurrency(monthlyTotal, defaultCurrency)}</p>
        </div>
      </GlassCard>
      <GlassCard>
        <div className="p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>年度支出</p>
          <p className="text-2xl font-bold mt-1">{formatCurrency(yearlyTotal, defaultCurrency)}</p>
        </div>
      </GlassCard>
      <GlassCard>
        <div className="p-5">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>活跃订阅</p>
          <p className="text-2xl font-bold mt-1">{active.length} 个</p>
          <p className="text-xs mt-1" style={{ color: "var(--color-warning)" }}>{expiringSoon} 个即将到期</p>
        </div>
      </GlassCard>
    </div>
  );
}
