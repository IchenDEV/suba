use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Category {
    pub id: i64,
    pub name: String,
    pub icon: String,
    pub color: String,
    pub sort_order: i64,
    pub is_system: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Subscription {
    pub id: i64,
    pub name: String,
    pub provider: Option<String>,
    pub category_id: Option<i64>,
    pub icon: Option<String>,
    pub color: Option<String>,
    pub billing_cycle: String,
    pub custom_cycle_days: Option<i64>,
    pub amount: f64,
    pub currency: String,
    pub start_date: String,
    pub end_date: Option<String>,
    pub next_renewal_date: Option<String>,
    pub auto_renew: bool,
    pub renewal_method: String,
    pub payment_method: Option<String>,
    pub plan_name: Option<String>,
    pub description: Option<String>,
    pub account_id: Option<String>,
    pub url: Option<String>,
    pub cancel_url: Option<String>,
    pub tags: Option<String>,
    pub notes: Option<String>,
    pub sort_order: i64,
    pub is_archived: bool,
    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Reminder {
    pub id: i64,
    pub subscription_id: i64,
    pub reminder_type: String,
    pub days_before: i64,
    pub enabled: bool,
    pub last_triggered_at: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Payment {
    pub id: i64,
    pub subscription_id: i64,
    pub amount: f64,
    pub currency: String,
    pub paid_at: String,
    pub payment_method: Option<String>,
    pub notes: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AIProvider {
    pub id: i64,
    pub provider_type: String,
    pub display_name: String,
    pub api_key_encrypted: String,
    pub org_id: Option<String>,
    pub enabled: bool,
    pub refresh_interval_sec: i64,
    pub last_fetched_at: Option<String>,
    pub created_at: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AIUsageSnapshot {
    pub id: i64,
    pub provider_id: i64,
    pub period_type: String,
    pub tokens_used: i64,
    pub tokens_limit: i64,
    pub cost_usd: f64,
    pub model: Option<String>,
    pub fetched_at: String,
}

// Input structs for creating/updating (no id, no created_at/updated_at)

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewCategory {
    pub name: String,
    pub icon: String,
    pub color: String,
    pub sort_order: i64,
    pub is_system: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewSubscription {
    pub name: String,
    pub provider: Option<String>,
    pub category_id: Option<i64>,
    pub icon: Option<String>,
    pub color: Option<String>,
    pub billing_cycle: String,
    pub custom_cycle_days: Option<i64>,
    pub amount: f64,
    pub currency: String,
    pub start_date: String,
    pub end_date: Option<String>,
    pub next_renewal_date: Option<String>,
    pub auto_renew: bool,
    pub renewal_method: String,
    pub payment_method: Option<String>,
    pub plan_name: Option<String>,
    pub description: Option<String>,
    pub account_id: Option<String>,
    pub url: Option<String>,
    pub cancel_url: Option<String>,
    pub tags: Option<String>,
    pub notes: Option<String>,
    pub sort_order: i64,
    pub is_archived: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewReminder {
    pub subscription_id: i64,
    pub reminder_type: String,
    pub days_before: i64,
    pub enabled: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewPayment {
    pub subscription_id: i64,
    pub amount: f64,
    pub currency: String,
    pub paid_at: String,
    pub payment_method: Option<String>,
    pub notes: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewAIProvider {
    pub provider_type: String,
    pub display_name: String,
    pub api_key_encrypted: String,
    pub org_id: Option<String>,
    pub enabled: bool,
    pub refresh_interval_sec: i64,
}
