"use client";
import { GlassCard } from "@/components/glass/glass-card";
import { GlassBadge } from "@/components/glass/glass-badge";
import type { Subscription } from "@/lib/types";
import { formatCurrency, daysUntil, billingCycleLabel } from "@/lib/utils";

interface Props { subscription: Subscription; onClick?: () => void; }

export function SubscriptionCard({ subscription: sub, onClick }: Props) {
  const days = sub.next_renewal_date ? daysUntil(sub.next_renewal_date) : null;
  return (
    <GlassCard className="cursor-pointer" onClick={onClick}>
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0" style={{ background: sub.color || "var(--accent)" }}>
            {sub.name[0]}
          </div>
          <div className="min-w-0">
            <p className="font-semibold truncate">{sub.name}</p>
            {sub.plan_name && <p className="text-xs truncate" style={{ color: "var(--text-tertiary)" }}>{sub.plan_name}</p>}
          </div>
        </div>
        <p className="text-xl font-bold">{formatCurrency(sub.amount, sub.currency)}<span className="text-xs font-normal opacity-60">/{billingCycleLabel(sub.billing_cycle).replace("付", "")}</span></p>
        <div className="flex items-center gap-2 mt-3">
          {days !== null && <span className="text-xs" style={{ color: "var(--text-secondary)" }}>续费: {sub.next_renewal_date}</span>}
          <GlassBadge variant={sub.auto_renew ? "info" : "default"}>{sub.auto_renew ? "自动" : "手动"}</GlassBadge>
        </div>
      </div>
    </GlassCard>
  );
}
