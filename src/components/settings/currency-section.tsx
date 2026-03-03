"use client";
import { GlassPanel } from "@/components/glass/glass-panel";
import { GlassSelect } from "@/components/glass/glass-select";

const CURRENCIES = [
  { code: "CNY", name: "人民币 (¥)" },
  { code: "USD", name: "美元 ($)" },
  { code: "EUR", name: "欧元 (€)" },
  { code: "GBP", name: "英镑 (£)" },
  { code: "JPY", name: "日元 (¥)" },
  { code: "KRW", name: "韩元 (₩)" },
];

interface Props {
  currency: string;
  onCurrencyChange: (v: string) => void;
}

export function CurrencySection({ currency, onCurrencyChange }: Props) {
  return (
    <GlassPanel className="p-5 space-y-4">
      <h2 className="font-semibold text-lg">货币与地区</h2>
      <div className="flex items-center justify-between">
        <span className="text-sm">默认货币</span>
        <GlassSelect value={currency} onChange={e => onCurrencyChange(e.target.value)} className="w-48">
          {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.code} - {c.name}</option>)}
        </GlassSelect>
      </div>
    </GlassPanel>
  );
}
