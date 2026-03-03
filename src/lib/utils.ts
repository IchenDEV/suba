import type { BillingCycle } from "@/lib/types";

const CURRENCY_SYMBOLS: Record<string, string> = {
  CNY: "¥",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

export function formatCurrency(amount: number, currency: string): string {
  const symbol = CURRENCY_SYMBOLS[currency] ?? currency + " ";
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function daysUntil(dateStr: string): number {
  const target = new Date(dateStr);
  const now = new Date();
  target.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function urgencyColor(days: number): string {
  if (days < 3) return "var(--color-danger)";
  if (days < 7) return "var(--color-warning)";
  if (days < 14) return "var(--color-info)";
  return "var(--color-success)";
}

export function billingCycleLabel(cycle: BillingCycle): string {
  const labels: Record<BillingCycle, string> = {
    weekly: "每周",
    monthly: "每月",
    quarterly: "每季度",
    yearly: "每年",
    lifetime: "终身",
    custom: "自定义",
  };
  return labels[cycle];
}

export function monthlyEquivalent(
  amount: number,
  cycle: BillingCycle,
  customDays?: number
): number {
  switch (cycle) {
    case "weekly":
      return (amount * 52) / 12;
    case "monthly":
      return amount;
    case "quarterly":
      return amount / 3;
    case "yearly":
      return amount / 12;
    case "lifetime":
      return 0;
    case "custom":
      return customDays ? (amount * 30) / customDays : amount;
    default:
      return amount;
  }
}
