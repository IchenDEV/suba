"use client";

import { useEffect, useState } from "react";
import { GlassPanel } from "@/components/glass/glass-panel";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { UpcomingRenewals } from "@/components/dashboard/upcoming-renewals";
import { SpendingSparkline } from "@/components/dashboard/spending-sparkline";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { getSubscriptions } from "@/lib/commands";
import type { Subscription } from "@/lib/types";

export default function DashboardPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);

  useEffect(() => {
    getSubscriptions().then(setSubscriptions);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <QuickActions />
      </div>
      <OverviewCards subscriptions={subscriptions} defaultCurrency="CNY" />
      <GlassPanel className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>即将到期 (未来 30 天)</h2>
        </div>
        <UpcomingRenewals subscriptions={subscriptions} />
      </GlassPanel>
      <SpendingSparkline />
    </div>
  );
}
