"use client";
import { useEffect, useState } from "react";
import { GlassPanel } from "@/components/glass/glass-panel";
import { FilterBar } from "@/components/subscriptions/filter-bar";
import { SubscriptionCard } from "@/components/subscriptions/subscription-card";
import { SubscriptionListItem } from "@/components/subscriptions/subscription-list-item";
import { SubscriptionForm } from "@/components/subscriptions/subscription-form";
import { getSubscriptions, getCategories, saveSubscription } from "@/lib/commands";
import type { Subscription, Category } from "@/lib/types";

export default function SubscriptionsPage() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"card" | "list">("card");
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => { getSubscriptions().then(setSubs); getCategories().then(setCategories); }, []);

  const filtered = subs.filter(s => !s.is_archived && s.name.toLowerCase().includes(search.toLowerCase()));

  // Group by category for card view
  const grouped = categories.map(cat => ({
    category: cat,
    items: filtered.filter(s => s.category_id === cat.id),
  })).filter(g => g.items.length > 0);

  // Handle save
  const handleSave = async (data: Partial<Subscription>) => {
    const saved = await saveSubscription(data);
    setSubs(prev => {
      const idx = prev.findIndex(s => s.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [...prev, saved];
    });
    setFormOpen(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">订阅管理</h1>
      <FilterBar search={search} onSearchChange={setSearch} view={view} onViewChange={setView} onAdd={() => setFormOpen(true)} />

      {view === "card" ? (
        <div className="space-y-6">
          {grouped.map(({ category, items }) => (
            <div key={category.id}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full" style={{ background: category.color }} />
                <span className="text-sm font-medium">{category.name}</span>
                <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>({items.length})</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {items.map(sub => <SubscriptionCard key={sub.id} subscription={sub} />)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <GlassPanel>
          {filtered.map(sub => <SubscriptionListItem key={sub.id} subscription={sub} />)}
        </GlassPanel>
      )}

      <SubscriptionForm open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} categories={categories} />
    </div>
  );
}
