use crate::models::Subscription;
use std::path::Path;

pub fn export_csv(subs: &[Subscription], path: &Path) -> Result<(), Box<dyn std::error::Error>> {
    let mut wtr = csv::Writer::from_path(path)?;
    wtr.write_record(&[
        "name",
        "provider",
        "amount",
        "currency",
        "billing_cycle",
        "start_date",
        "next_renewal_date",
        "auto_renew",
        "plan_name",
    ])?;
    for sub in subs {
        wtr.write_record(&[
            &sub.name,
            sub.provider.as_deref().unwrap_or(""),
            &sub.amount.to_string(),
            &sub.currency,
            &sub.billing_cycle,
            &sub.start_date,
            sub.next_renewal_date.as_deref().unwrap_or(""),
            &sub.auto_renew.to_string(),
            sub.plan_name.as_deref().unwrap_or(""),
        ])?;
    }
    wtr.flush()?;
    Ok(())
}

pub fn export_json(subs: &[Subscription], path: &Path) -> Result<(), Box<dyn std::error::Error>> {
    let json = serde_json::to_string_pretty(subs)?;
    std::fs::write(path, json)?;
    Ok(())
}

pub fn import_json(path: &Path) -> Result<Vec<Subscription>, Box<dyn std::error::Error>> {
    let data = std::fs::read_to_string(path)?;
    let subs: Vec<Subscription> = serde_json::from_str(&data)?;
    Ok(subs)
}
