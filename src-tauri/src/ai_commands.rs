use suba_core::ai_tracker;

#[tauri::command]
pub async fn fetch_ai_usage(provider_type: String, api_key: String) -> Result<ai_tracker::UsageSummary, String> {
    ai_tracker::fetch_usage(&provider_type, &api_key).await.map_err(|e| e.to_string())
}
