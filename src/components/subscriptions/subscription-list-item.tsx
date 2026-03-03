"use client";
import { GlassBadge } from "@/components/glass/glass-badge";
import type { Subscription } from "@/lib/types";
import { formatCurrency, billingCycleLabel } from "@/lib/utils";

interface Props { subscription: Subscription; onClick?: () => void; }

export function SubscriptionListItem({ subscription: sub, onClick }: Props) {
  return (
    <div onClick={onClick} className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-colors hover:bg-white/10">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0" style={{ background: sub.color || "var(--accent)" }}>
        {sub.name[0]}
      </div>
      <span className="font-medium flex-1 truncate">{sub.name}</span>
      <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{sub.plan_name || ""}</span>
      <span className="font-semibold w-28 text-right">{formatCurrency(sub.amount, sub.currency)}/{billingCycleLabel(sub.billing_cycle).replace("付", "")}</span>
      <span className="text-xs w-24 text-right" style={{ color: "var(--text-secondary)" }}>{sub.next_renewal_date || "-"}</span>
      <GlassBadge variant={sub.auto_renew ? "info" : "default"}>{sub.auto_renew ? "自动" : "手动"}</GlassBadge>
    </div>
  );
}
