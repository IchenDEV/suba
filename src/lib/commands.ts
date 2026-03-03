import { invoke } from "@tauri-apps/api/core";
import type {
  Subscription,
  Category,
  AIProvider,
  AppSettings,
} from "@/lib/types";

const now = new Date().toISOString().slice(0, 10);

const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: "流媒体", icon: "tv", color: "#E50914", sort_order: 1, is_system: true },
  { id: 2, name: "音乐", icon: "music", color: "#1DB954", sort_order: 2, is_system: true },
  { id: 3, name: "AI", icon: "cpu", color: "#8B5CF6", sort_order: 3, is_system: true },
  { id: 4, name: "生产力", icon: "briefcase", color: "#3B82F6", sort_order: 4, is_system: true },
  { id: 5, name: "设计", icon: "palette", color: "#F472B6", sort_order: 5, is_system: true },
  { id: 6, name: "开发", icon: "code", color: "#F59E0B", sort_order: 6, is_system: true },
  { id: 7, name: "云存储", icon: "cloud", color: "#10B981", sort_order: 7, is_system: true },
  { id: 8, name: "游戏", icon: "gamepad", color: "#06B6D4", sort_order: 8, is_system: true },
  { id: 9, name: "其他", icon: "folder", color: "#6B7280", sort_order: 9, is_system: true },
];

const MOCK_SUBSCRIPTIONS: Subscription[] = [
  { id: 1, name: "Netflix", provider: "Netflix", category_id: 1, icon: null, color: "#E50914", billing_cycle: "monthly", custom_cycle_days: null, amount: 15.99, currency: "USD", start_date: "2024-01-01", end_date: null, next_renewal_date: "2025-04-01", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Standard", description: null, account_id: null, url: "https://netflix.com", cancel_url: null, tags: null, notes: null, sort_order: 1, is_archived: false, created_at: now, updated_at: now },
  { id: 2, name: "Spotify", provider: "Spotify", category_id: 2, icon: null, color: "#1DB954", billing_cycle: "monthly", custom_cycle_days: null, amount: 9.99, currency: "USD", start_date: "2024-02-15", end_date: null, next_renewal_date: "2025-03-15", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Premium", description: null, account_id: null, url: "https://spotify.com", cancel_url: null, tags: null, notes: null, sort_order: 2, is_archived: false, created_at: now, updated_at: now },
  { id: 3, name: "Claude Pro", provider: "Anthropic", category_id: 3, icon: null, color: "#8B5CF6", billing_cycle: "monthly", custom_cycle_days: null, amount: 20, currency: "USD", start_date: "2024-03-01", end_date: null, next_renewal_date: "2025-04-01", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Pro", description: null, account_id: null, url: "https://claude.ai", cancel_url: null, tags: null, notes: null, sort_order: 3, is_archived: false, created_at: now, updated_at: now },
  { id: 4, name: "ChatGPT Plus", provider: "OpenAI", category_id: 3, icon: null, color: "#10A37F", billing_cycle: "monthly", custom_cycle_days: null, amount: 20, currency: "USD", start_date: "2024-03-10", end_date: null, next_renewal_date: "2025-04-10", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Plus", description: null, account_id: null, url: "https://chat.openai.com", cancel_url: null, tags: null, notes: null, sort_order: 4, is_archived: false, created_at: now, updated_at: now },
  { id: 5, name: "Notion", provider: "Notion", category_id: 4, icon: null, color: "#000000", billing_cycle: "monthly", custom_cycle_days: null, amount: 10, currency: "USD", start_date: "2024-01-20", end_date: null, next_renewal_date: "2025-03-20", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Plus", description: null, account_id: null, url: "https://notion.so", cancel_url: null, tags: null, notes: null, sort_order: 5, is_archived: false, created_at: now, updated_at: now },
  { id: 6, name: "Figma", provider: "Figma", category_id: 5, icon: null, color: "#F24E1E", billing_cycle: "monthly", custom_cycle_days: null, amount: 15, currency: "USD", start_date: "2024-02-01", end_date: null, next_renewal_date: "2025-04-01", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Professional", description: null, account_id: null, url: "https://figma.com", cancel_url: null, tags: null, notes: null, sort_order: 6, is_archived: false, created_at: now, updated_at: now },
  { id: 7, name: "GitHub Copilot", provider: "GitHub", category_id: 6, icon: null, color: "#24292F", billing_cycle: "monthly", custom_cycle_days: null, amount: 10, currency: "USD", start_date: "2024-03-01", end_date: null, next_renewal_date: "2025-04-01", auto_renew: true, renewal_method: "auto_debit", payment_method: "信用卡", plan_name: "Individual", description: null, account_id: null, url: "https://github.com", cancel_url: null, tags: null, notes: null, sort_order: 7, is_archived: false, created_at: now, updated_at: now },
];

const MOCK_SETTINGS: AppSettings = {
  theme: "auto",
  accent_color: "#007AFF",
  background_preset: "default",
  default_currency: "CNY",
  reminder_default_days: 3,
  global_shortcut: "Cmd+Shift+S",
  auto_start: false,
  tray_mode: "minimize",
};

export async function getSubscriptions(): Promise<Subscription[]> {
  try {
    return await invoke<Subscription[]>("get_subscriptions");
  } catch {
    return MOCK_SUBSCRIPTIONS;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    return await invoke<Category[]>("get_categories");
  } catch {
    return MOCK_CATEGORIES;
  }
}

export async function getStats(
  period: "month" | "year"
): Promise<{ total: number; count: number }> {
  try {
    return await invoke<{ total: number; count: number }>("get_stats", {
      period,
    });
  } catch {
    const total = MOCK_SUBSCRIPTIONS.reduce((s, sub) => s + sub.amount, 0);
    return { total: period === "month" ? total : total * 12, count: MOCK_SUBSCRIPTIONS.length };
  }
}

export async function getAIProviders(): Promise<AIProvider[]> {
  try {
    return await invoke<AIProvider[]>("get_ai_providers");
  } catch {
    return [];
  }
}

export async function getSettings(): Promise<AppSettings> {
  try {
    return await invoke<AppSettings>("get_settings");
  } catch {
    return MOCK_SETTINGS;
  }
}

export async function saveSubscription(
  sub: Partial<Subscription>
): Promise<Subscription> {
  try {
    return await invoke<Subscription>("save_subscription", { sub });
  } catch {
    const id = sub.id ?? Date.now();
    const created = { ...MOCK_SUBSCRIPTIONS[0], ...sub, id } as Subscription;
    return created;
  }
}

export async function deleteSubscription(id: number): Promise<void> {
  try {
    await invoke("delete_subscription", { id });
  } catch {
    // mock: no-op
  }
}

export async function saveSettings(
  settings: Partial<AppSettings>
): Promise<void> {
  try {
    await invoke("save_settings", { settings });
  } catch {
    // mock: no-op
  }
}
