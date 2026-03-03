use std::collections::HashMap;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExchangeRates {
    pub base: String,
    pub rates: HashMap<String, f64>,
    pub updated_at: String,
}

pub fn convert(amount: f64, from: &str, to: &str, rates: &ExchangeRates) -> f64 {
    if from == to {
        return amount;
    }
    let from_rate = rates.rates.get(from).copied().unwrap_or(1.0);
    let to_rate = rates.rates.get(to).copied().unwrap_or(1.0);
    amount / from_rate * to_rate
}

pub fn currency_symbol(code: &str) -> String {
    match code {
        "CNY" => "¥".into(),
        "USD" => "$".into(),
        "EUR" => "€".into(),
        "GBP" => "£".into(),
        "JPY" => "¥".into(),
        "KRW" => "₩".into(),
        _ => code.to_string(),
    }
}

pub fn format_currency(amount: f64, code: &str) -> String {
    let symbol = currency_symbol(code);
    format!("{}{:.2}", symbol, amount)
}
