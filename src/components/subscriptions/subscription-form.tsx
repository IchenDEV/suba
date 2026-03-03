"use client";
import { useState, useEffect } from "react";
import { GlassModal } from "@/components/glass/glass-modal";
import { GlassInput } from "@/components/glass/glass-input";
import { GlassSelect } from "@/components/glass/glass-select";
import { GlassButton } from "@/components/glass/glass-button";
import { GlassToggle } from "@/components/glass/glass-toggle";
import type { Subscription, Category } from "@/lib/types";
import type { BillingCycle, RenewalMethod } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: Partial<Subscription>) => void;
  categories: Category[];
  initial?: Subscription | null;
}

const BILLING_CYCLES: { value: BillingCycle; label: string }[] = [
  { value: "weekly", label: "每周" },
  { value: "monthly", label: "每月" },
  { value: "quarterly", label: "每季度" },
  { value: "yearly", label: "每年" },
  { value: "lifetime", label: "终身" },
  { value: "custom", label: "自定义" },
];

const RENEWAL_METHODS: { value: RenewalMethod; label: string }[] = [
  { value: "auto_debit", label: "自动扣款" },
  { value: "manual", label: "手动" },
];

const CURRENCIES = ["CNY", "USD", "EUR", "GBP", "JPY"];

export function SubscriptionForm({ open, onClose, onSave, categories, initial }: Props) {
  const [name, setName] = useState("");
  const [provider, setProvider] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [planName, setPlanName] = useState("");
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("CNY");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [startDate, setStartDate] = useState("");
  const [nextRenewalDate, setNextRenewalDate] = useState("");
  const [autoRenew, setAutoRenew] = useState(true);
  const [renewalMethod, setRenewalMethod] = useState<RenewalMethod>("auto_debit");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setProvider(initial.provider ?? "");
      setCategoryId(initial.category_id);
      setPlanName(initial.plan_name ?? "");
      setAmount(initial.amount.toString());
      setCurrency(initial.currency);
      setBillingCycle(initial.billing_cycle);
      setStartDate(initial.start_date ?? "");
      setNextRenewalDate(initial.next_renewal_date ?? "");
      setAutoRenew(initial.auto_renew);
      setRenewalMethod(initial.renewal_method);
      setPaymentMethod(initial.payment_method ?? "");
      setUrl(initial.url ?? "");
      setNotes(initial.notes ?? "");
    } else {
      setName("");
      setProvider("");
      setCategoryId(null);
      setPlanName("");
      setAmount("");
      setCurrency("CNY");
      setBillingCycle("monthly");
      setStartDate("");
      setNextRenewalDate("");
      setAutoRenew(true);
      setRenewalMethod("auto_debit");
      setPaymentMethod("");
      setUrl("");
      setNotes("");
    }
  }, [initial, open]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    const numAmount = parseFloat(amount) || 0;
    const defaultStartDate = new Date().toISOString().slice(0, 10);
    onSave({
      ...(initial?.id && { id: initial.id }),
      name: name.trim(),
      provider: provider.trim() || null,
      category_id: categoryId,
      plan_name: planName.trim() || null,
      amount: numAmount,
      currency,
      billing_cycle: billingCycle,
      start_date: startDate || defaultStartDate,
      next_renewal_date: nextRenewalDate || null,
      auto_renew: autoRenew,
      renewal_method: renewalMethod,
      payment_method: paymentMethod.trim() || null,
      url: url.trim() || null,
      notes: notes.trim() || null,
    });
  };

  return (
    <GlassModal open={open} onClose={onClose} title={initial ? "编辑订阅" : "新增订阅"}>
      <div className="space-y-4 max-h-[60vh] overflow-y-auto">
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>名称 *</label>
          <GlassInput value={name} onChange={e => setName(e.target.value)} placeholder="订阅名称" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>提供商</label>
          <GlassInput value={provider} onChange={e => setProvider(e.target.value)} placeholder="如 Netflix" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>分类</label>
          <GlassSelect value={categoryId ?? ""} onChange={e => setCategoryId(e.target.value ? Number(e.target.value) : null)}>
            <option value="">选择分类</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </GlassSelect>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>套餐名称</label>
          <GlassInput value={planName} onChange={e => setPlanName(e.target.value)} placeholder="如 Standard" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>金额</label>
            <GlassInput type="number" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>货币</label>
            <GlassSelect value={currency} onChange={e => setCurrency(e.target.value)}>
              {CURRENCIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </GlassSelect>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>计费周期</label>
          <GlassSelect value={billingCycle} onChange={e => setBillingCycle(e.target.value as BillingCycle)}>
            {BILLING_CYCLES.map(b => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </GlassSelect>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>开始日期</label>
            <GlassInput type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>下次续费</label>
            <GlassInput type="date" value={nextRenewalDate} onChange={e => setNextRenewalDate(e.target.value)} />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <GlassToggle checked={autoRenew} onChange={setAutoRenew} label="自动续费" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>续费方式</label>
          <GlassSelect value={renewalMethod} onChange={e => setRenewalMethod(e.target.value as RenewalMethod)}>
            {RENEWAL_METHODS.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </GlassSelect>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>支付方式</label>
          <GlassInput value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} placeholder="如 信用卡" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>链接</label>
          <GlassInput type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" style={{ color: "var(--text-secondary)" }}>备注</label>
          <GlassInput value={notes} onChange={e => setNotes(e.target.value)} placeholder="备注" />
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-[var(--glass-border)]">
        <GlassButton variant="ghost" onClick={onClose}>取消</GlassButton>
        <GlassButton variant="accent" onClick={handleSubmit} disabled={!name.trim()}>保存</GlassButton>
      </div>
    </GlassModal>
  );
}
