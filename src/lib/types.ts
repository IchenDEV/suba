export type BillingCycle =
  | "weekly"
  | "monthly"
  | "quarterly"
  | "yearly"
  | "lifetime"
  | "custom";
export type RenewalMethod = "auto_debit" | "manual";
export type ReminderType =
  | "before_expiry"
  | "renewal_day"
  | "price_change"
  | "trial_ending";
export type AIProviderType = "openai" | "anthropic" | "copilot" | "cursor";

export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  sort_order: number;
  is_system: boolean;
}

export interface Subscription {
  id: number;
  name: string;
  provider: string | null;
  category_id: number | null;
  icon: string | null;
  color: string | null;
  billing_cycle: BillingCycle;
  custom_cycle_days: number | null;
  amount: number;
  currency: string;
  start_date: string;
  end_date: string | null;
  next_renewal_date: string | null;
  auto_renew: boolean;
  renewal_method: RenewalMethod;
  payment_method: string | null;
  plan_name: string | null;
  description: string | null;
  account_id: string | null;
  url: string | null;
  cancel_url: string | null;
  tags: string | null;
  notes: string | null;
  sort_order: number;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: number;
  subscription_id: number;
  reminder_type: ReminderType;
  days_before: number;
  enabled: boolean;
  last_triggered_at: string | null;
  created_at: string;
}

export interface Payment {
  id: number;
  subscription_id: number;
  amount: number;
  currency: string;
  paid_at: string;
  payment_method: string | null;
  notes: string | null;
  created_at: string;
}

export interface AIProvider {
  id: number;
  provider_type: AIProviderType;
  display_name: string;
  api_key_encrypted: string;
  org_id: string | null;
  enabled: boolean;
  refresh_interval_sec: number;
  last_fetched_at: string | null;
  created_at: string;
}

export interface AIUsageSnapshot {
  id: number;
  provider_id: number;
  period_type: "session" | "daily" | "weekly" | "monthly";
  tokens_used: number;
  tokens_limit: number;
  cost_usd: number;
  model: string | null;
  fetched_at: string;
}

export interface AppSettings {
  theme: "light" | "dark" | "auto";
  accent_color: string;
  background_preset: string;
  default_currency: string;
  reminder_default_days: number;
  global_shortcut: string;
  auto_start: boolean;
  tray_mode: string;
}
