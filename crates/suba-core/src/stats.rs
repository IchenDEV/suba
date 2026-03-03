use crate::models::Subscription;
use chrono::{NaiveDate, Utc};
use serde::{Deserialize, Serialize};

pub struct MonthlyStats {
    pub total: f64,
    pub currency: String,
    pub count: usize,
    pub by_category: Vec<CategorySpending>,
    pub by_currency: Vec<CurrencySpending>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CategorySpending {
    pub category_id: Option<i64>,
    pub category_name: String,
    pub total: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CurrencySpending {
    pub currency: String,
    pub total: f64,
}

/// Calculate monthly equivalent for a single subscription
pub fn monthly_equivalent(
    amount: f64,
    cycle: &str,
    custom_days: Option<i64>,
) -> f64 {
    match cycle {
        "weekly" => amount * (30.0 / 7.0),
        "monthly" => amount,
        "quarterly" => amount / 3.0,
        "yearly" => amount / 12.0,
        "lifetime" => 0.0,
        "custom" => {
            if let Some(days) = custom_days {
                if days > 0 {
                    amount * (30.0 / days as f64)
                } else {
                    0.0
                }
            } else {
                0.0
            }
        }
        _ => amount,
    }
}

/// Calculate monthly equivalent spending for all active subscriptions
pub fn monthly_spending(subs: &[Subscription]) -> f64 {
    subs.iter()
        .filter(|s| !s.is_archived)
        .map(|s| {
            monthly_equivalent(
                s.amount,
                &s.billing_cycle,
                s.custom_cycle_days,
            )
        })
        .sum()
}

/// Group spending by category
pub fn spending_by_category(subs: &[Subscription]) -> Vec<CategorySpending> {
    let mut by_id: std::collections::HashMap<Option<i64>, f64> =
        std::collections::HashMap::new();

    for sub in subs.iter().filter(|s| !s.is_archived) {
        let monthly = monthly_equivalent(
            sub.amount,
            &sub.billing_cycle,
            sub.custom_cycle_days,
        );
        *by_id.entry(sub.category_id).or_insert(0.0) += monthly;
    }

    let name_for = |id: Option<i64>| -> String {
        match id {
            None => "Uncategorized".into(),
            Some(id) => format!("Category {}", id),
        }
    };

    let mut result: Vec<CategorySpending> = by_id
        .into_iter()
        .map(|(category_id, total)| CategorySpending {
            category_name: name_for(category_id),
            category_id,
            total,
        })
        .collect();
    result.sort_by(|a, b| b.total.partial_cmp(&a.total).unwrap_or(std::cmp::Ordering::Equal));
    result
}

/// Group spending by currency
pub fn spending_by_currency(subs: &[Subscription]) -> Vec<CurrencySpending> {
    let mut by_curr: std::collections::HashMap<String, f64> =
        std::collections::HashMap::new();

    for sub in subs.iter().filter(|s| !s.is_archived) {
        let monthly = monthly_equivalent(
            sub.amount,
            &sub.billing_cycle,
            sub.custom_cycle_days,
        );
        *by_curr.entry(sub.currency.clone()).or_insert(0.0) += monthly;
    }

    let mut result: Vec<CurrencySpending> = by_curr
        .into_iter()
        .map(|(currency, total)| CurrencySpending { currency, total })
        .collect();
    result.sort_by(|a, b| b.total.partial_cmp(&a.total).unwrap_or(std::cmp::Ordering::Equal));
    result
}

/// Get subscriptions expiring within N days
pub fn upcoming_renewals(subs: &[Subscription], days: i64) -> Vec<&Subscription> {
    let today = Utc::now().date_naive();
    let mut result: Vec<&Subscription> = subs
        .iter()
        .filter(|s| !s.is_archived)
        .filter_map(|s| {
            let renewal_str = s.next_renewal_date.as_ref()?;
            let renewal_date = NaiveDate::parse_from_str(renewal_str, "%Y-%m-%d").ok()?;
            let remaining = (renewal_date - today).num_days();
            if remaining >= 0 && remaining <= days {
                Some(s)
            } else {
                None
            }
        })
        .collect();
    result.sort_by_key(|s| s.next_renewal_date.as_deref());
    result
}
