"use client";

import { GlassCard } from "@/components/glass/glass-card";
import { GlassBadge } from "@/components/glass/glass-badge";
import type { Subscription } from "@/lib/types";
import { formatCurrency, daysUntil, billingCycleLabel } from "@/lib/utils";

interface UpcomingRenewalsProps {
  subscriptions: Subscription[];
}

export function UpcomingRenewals({ subscriptions }: UpcomingRenewalsProps) {
  const upcoming = subscriptions
    .filter(s => !s.is_archived && s.next_renewal_date)
    .map(s => ({ ...s, _days: daysUntil(s.next_renewal_date!) }))
    .filter(s => s._days >= 0 && s._days <= 30)
    .sort((a, b) => a._days - b._days);

  if (upcoming.length === 0) {
    return (
      <div className="py-8 text-center" style={{ color: "var(--text-tertiary)" }}>
        近期无到期订阅
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {upcoming.map(sub => (
        <GlassCard key={sub.id} className="shrink-0 w-44">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: sub.color || "var(--accent)" }}>
                {sub.name[0]}
              </div>
              <span className="text-sm font-semibold truncate">{sub.name}</span>
            </div>
            <p className="text-lg font-bold">{formatCurrency(sub.amount, sub.currency)}<span className="text-xs font-normal opacity-70">/{billingCycleLabel(sub.billing_cycle).replace("付", "")}</span></p>
            <div className="mt-2">
              <GlassBadge variant={sub._days <= 3 ? "danger" : sub._days <= 7 ? "warning" : sub._days <= 14 ? "info" : "success"}>
                {sub._days === 0 ? "今天" : `${sub._days} 天后`}
              </GlassBadge>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
