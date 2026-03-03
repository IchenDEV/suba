use suba_core::db;
use suba_core::models::*;
use suba_core::stats;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct StatsResult {
    pub total: f64,
    pub count: usize,
    pub by_category: Vec<stats::CategorySpending>,
    pub by_currency: Vec<stats::CurrencySpending>,
}

#[tauri::command]
pub fn get_subscriptions() -> Result<Vec<Subscription>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::list_subscriptions(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_categories() -> Result<Vec<Category>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::list_categories(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn save_subscription(sub: NewSubscription) -> Result<Subscription, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::create_subscription(&conn, &sub).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn update_subscription_cmd(id: i64, sub: NewSubscription) -> Result<Subscription, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::update_subscription(&conn, id, &sub).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn delete_subscription(id: i64) -> Result<(), String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::delete_subscription(&conn, id).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_stats(period: String) -> Result<StatsResult, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    let subs = db::list_subscriptions(&conn).map_err(|e| e.to_string())?;
    let active: Vec<_> = subs.into_iter().filter(|s| !s.is_archived).collect();
    let total = stats::monthly_spending(&active);
    let total = if period == "year" { total * 12.0 } else { total };
    Ok(StatsResult {
        total,
        count: active.len(),
        by_category: stats::spending_by_category(&active),
        by_currency: stats::spending_by_currency(&active),
    })
}

#[tauri::command]
pub fn get_ai_providers() -> Result<Vec<AIProvider>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::list_ai_providers(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_settings() -> Result<std::collections::HashMap<String, String>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::get_all_settings(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn save_setting(key: String, value: String) -> Result<(), String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::set_setting(&conn, &key, &value).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_reminders(subscription_id: i64) -> Result<Vec<Reminder>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::list_reminders(&conn, subscription_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn create_reminder_cmd(reminder: NewReminder) -> Result<Reminder, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::create_reminder(&conn, &reminder).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_payments(subscription_id: i64) -> Result<Vec<Payment>, String> {
    let conn = db::open_db().map_err(|e| e.to_string())?;
    db::list_payments(&conn, subscription_id).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn check_reminders_now(_app_handle: tauri::AppHandle) -> Result<Vec<String>, String> {
    use suba_core::reminder;

    let conn = db::open_db().map_err(|e| e.to_string())?;
    let subs = db::list_subscriptions(&conn).map_err(|e| e.to_string())?;
    let mut all_reminders = Vec::new();
    for sub in &subs {
        if let Ok(reminders) = db::list_reminders(&conn, sub.id) {
            all_reminders.extend(reminders);
        }
    }
    let pending = reminder::check_reminders(&subs, &all_reminders);
    Ok(pending.iter().map(|p| p.message.clone()).collect())
}
