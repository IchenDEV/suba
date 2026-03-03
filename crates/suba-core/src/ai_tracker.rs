use serde::{Deserialize, Serialize};
use thiserror::Error;

#[derive(Error, Debug)]
pub enum AITrackerError {
    #[error("HTTP error: {0}")]
    Http(#[from] reqwest::Error),
    #[error("API error: {0}")]
    Api(String),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UsageSummary {
    pub provider: String,
    pub tokens_used: f64,
    pub tokens_limit: f64,
    pub cost_usd: f64,
    pub models: Vec<ModelUsage>,
    pub reset_days: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ModelUsage {
    pub model: String,
    pub tokens: f64,
}

/// Fetch OpenAI usage for the current billing period
pub async fn fetch_openai_usage(api_key: &str) -> Result<UsageSummary, AITrackerError> {
    let _ = api_key;
    // TODO: Call https://api.openai.com/v1/organization/usage/completions
    // with start_time as start of current month, bucket_width=1d, group_by=model
    // Sum up input_tokens + output_tokens across buckets
    Ok(UsageSummary {
        provider: "openai".into(),
        tokens_used: 0.0,
        tokens_limit: 0.0,
        cost_usd: 0.0,
        models: vec![],
        reset_days: 30,
    })
}

/// Fetch Anthropic usage
pub async fn fetch_anthropic_usage(api_key: &str) -> Result<UsageSummary, AITrackerError> {
    let _ = api_key;
    Ok(UsageSummary {
        provider: "anthropic".into(),
        tokens_used: 0.0,
        tokens_limit: 0.0,
        cost_usd: 0.0,
        models: vec![],
        reset_days: 30,
    })
}

/// Fetch usage for any provider
pub async fn fetch_usage(
    provider_type: &str,
    api_key: &str,
) -> Result<UsageSummary, AITrackerError> {
    match provider_type {
        "openai" => fetch_openai_usage(api_key).await,
        "anthropic" => fetch_anthropic_usage(api_key).await,
        _ => Err(AITrackerError::Api(format!(
            "Unsupported provider: {}",
            provider_type
        ))),
    }
}
