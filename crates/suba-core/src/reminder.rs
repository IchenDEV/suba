use crate::models::{Reminder, Subscription};
use crate::currency;
use chrono::{NaiveDate, Utc};

pub struct PendingReminder {
    pub subscription: Subscription,
    pub reminder: Reminder,
    pub days_remaining: i64,
    pub message: String,
}

/// Check all active reminders and return those that should fire now
pub fn check_reminders(
    subscriptions: &[Subscription],
    reminders: &[Reminder],
) -> Vec<PendingReminder> {
    let today = Utc::now().date_naive();
    let mut pending = Vec::new();

    for reminder in reminders {
        if !reminder.enabled {
            continue;
        }

        let sub = subscriptions.iter().find(|s| s.id == reminder.subscription_id);
        let Some(sub) = sub else { continue };
        if sub.is_archived {
            continue;
        }

        let Some(ref renewal_str) = sub.next_renewal_date else { continue };
        let Ok(renewal_date) = NaiveDate::parse_from_str(renewal_str, "%Y-%m-%d") else {
            continue;
        };

        let days_remaining = (renewal_date - today).num_days();

        let should_fire = match reminder.reminder_type.as_str() {
            "before_expiry" => {
                days_remaining <= reminder.days_before
                    && days_remaining >= 0
            }
            "renewal_day" => days_remaining == 0,
            "trial_ending" => {
                sub.tags.as_deref().unwrap_or("").contains("trial")
                    && days_remaining <= reminder.days_before
                    && days_remaining >= 0
            }
            _ => false,
        };

        if should_fire {
            if let Some(ref last) = reminder.last_triggered_at {
                if last.starts_with(&today.to_string()) {
                    continue;
                }
            }

            let message =
                format_reminder_message(sub, days_remaining, &reminder.reminder_type);
            pending.push(PendingReminder {
                subscription: sub.clone(),
                reminder: reminder.clone(),
                days_remaining,
                message,
            });
        }
    }

    pending.sort_by_key(|p| p.days_remaining);
    pending
}

fn format_reminder_message(sub: &Subscription, days: i64, rtype: &str) -> String {
    let amount_str = format_amount(sub.amount, &sub.currency);
    match rtype {
        "renewal_day" => format!("{} 今日续费 {}", sub.name, amount_str),
        "before_expiry" => format!("{} 将在 {} 天后续费 ({})", sub.name, days, amount_str),
        "trial_ending" => format!("{} 试用期将在 {} 天后结束", sub.name, days),
        _ => format!("{} 提醒", sub.name),
    }
}

fn format_amount(amount: f64, currency: &str) -> String {
    currency::format_currency(amount, currency)
}
