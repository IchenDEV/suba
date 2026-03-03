use std::collections::HashMap;
use std::path::PathBuf;

use chrono::Utc;
use rusqlite::Connection;
use thiserror::Error;

use crate::models::*;

#[derive(Error, Debug)]
pub enum DbError {
    #[error("Database error: {0}")]
    Rusqlite(#[from] rusqlite::Error),
    #[error("Not found")]
    NotFound,
    #[error("IO error: {0}")]
    Io(#[from] std::io::Error),
}

pub type Result<T> = std::result::Result<T, DbError>;

pub fn get_db_path() -> PathBuf {
    let dir = dirs::data_dir().unwrap_or_else(|| PathBuf::from("."));
    let suba_dir = dir.join("suba");
    std::fs::create_dir_all(&suba_dir).ok();
    suba_dir.join("suba.db")
}

pub fn open_db() -> Result<Connection> {
    let path = get_db_path();
    let conn = Connection::open(path)?;
    run_migrations(&conn)?;
    Ok(conn)
}

fn run_migrations(conn: &Connection) -> Result<()> {
    conn.execute_batch(
        "
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            icon TEXT NOT NULL,
            color TEXT NOT NULL,
            sort_order INTEGER NOT NULL DEFAULT 0,
            is_system INTEGER NOT NULL DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS subscriptions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            provider TEXT,
            category_id INTEGER,
            icon TEXT,
            color TEXT,
            billing_cycle TEXT NOT NULL,
            custom_cycle_days INTEGER,
            amount REAL NOT NULL,
            currency TEXT NOT NULL,
            start_date TEXT NOT NULL,
            end_date TEXT,
            next_renewal_date TEXT,
            auto_renew INTEGER NOT NULL DEFAULT 1,
            renewal_method TEXT NOT NULL,
            payment_method TEXT,
            plan_name TEXT,
            description TEXT,
            account_id TEXT,
            url TEXT,
            cancel_url TEXT,
            tags TEXT,
            notes TEXT,
            sort_order INTEGER NOT NULL DEFAULT 0,
            is_archived INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            FOREIGN KEY (category_id) REFERENCES categories(id)
        );

        CREATE TABLE IF NOT EXISTS reminders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subscription_id INTEGER NOT NULL,
            reminder_type TEXT NOT NULL,
            days_before INTEGER NOT NULL,
            enabled INTEGER NOT NULL DEFAULT 1,
            last_triggered_at TEXT,
            created_at TEXT NOT NULL,
            FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
        );

        CREATE TABLE IF NOT EXISTS payments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subscription_id INTEGER NOT NULL,
            amount REAL NOT NULL,
            currency TEXT NOT NULL,
            paid_at TEXT NOT NULL,
            payment_method TEXT,
            notes TEXT,
            created_at TEXT NOT NULL,
            FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
        );

        CREATE TABLE IF NOT EXISTS ai_providers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            provider_type TEXT NOT NULL,
            display_name TEXT NOT NULL,
            api_key_encrypted TEXT NOT NULL,
            org_id TEXT,
            enabled INTEGER NOT NULL DEFAULT 1,
            refresh_interval_sec INTEGER NOT NULL DEFAULT 3600,
            last_fetched_at TEXT,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS ai_usage_snapshots (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            provider_id INTEGER NOT NULL,
            period_type TEXT NOT NULL,
            tokens_used INTEGER NOT NULL,
            tokens_limit INTEGER NOT NULL,
            cost_usd REAL NOT NULL,
            model TEXT,
            fetched_at TEXT NOT NULL,
            FOREIGN KEY (provider_id) REFERENCES ai_providers(id)
        );

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
        ",
    )?;

    // Insert default categories if empty
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM categories", [], |r| r.get(0))?;
    if count == 0 {
        let defaults = [
            ("影音娱乐", "streaming", "#AF52DE", 1),
            ("开发工具", "dev-tools", "#007AFF", 2),
            ("AI 服务", "ai", "#34C759", 3),
            ("云服务", "cloud", "#5AC8FA", 4),
            ("生产力", "productivity", "#FF9500", 5),
            ("生活服务", "lifestyle", "#FF2D55", 6),
            ("教育学习", "education", "#FFCC00", 7),
            ("游戏", "gaming", "#FF3B30", 8),
            ("其他", "other", "#8E8E93", 9),
        ];
        for (name, icon, color, sort_order) in defaults {
            conn.execute(
                "INSERT INTO categories (name, icon, color, sort_order, is_system) VALUES (?1, ?2, ?3, ?4, 1)",
                rusqlite::params![name, icon, color, sort_order],
            )?;
        }
    }

    // Insert default settings if empty
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM settings", [], |r| r.get(0))?;
    if count == 0 {
        let defaults = [
            ("theme", "auto"),
            ("accent_color", "#007AFF"),
            ("background_preset", "aurora"),
            ("default_currency", "CNY"),
            ("reminder_default_days", "3"),
            ("global_shortcut", "Cmd+Shift+S"),
            ("auto_start", "false"),
            ("tray_mode", "show"),
        ];
        for (key, value) in defaults {
            conn.execute("INSERT INTO settings (key, value) VALUES (?1, ?2)", rusqlite::params![key, value])?;
        }
    }

    Ok(())
}

pub fn list_categories(conn: &Connection) -> Result<Vec<Category>> {
    let mut stmt = conn.prepare(
        "SELECT id, name, icon, color, sort_order, is_system FROM categories ORDER BY sort_order",
    )?;
    let rows = stmt.query_map([], |row| {
        Ok(Category {
            id: row.get(0)?,
            name: row.get(1)?,
            icon: row.get(2)?,
            color: row.get(3)?,
            sort_order: row.get(4)?,
            is_system: row.get::<_, i64>(5)? != 0,
        })
    })?;
    rows.collect::<std::result::Result<Vec<_>, _>>().map_err(Into::into)
}

pub fn create_category(conn: &Connection, cat: &NewCategory) -> Result<Category> {
    conn.execute(
        "INSERT INTO categories (name, icon, color, sort_order, is_system) VALUES (?1, ?2, ?3, ?4, ?5)",
        rusqlite::params![cat.name, cat.icon, cat.color, cat.sort_order, cat.is_system],
    )?;
    let id = conn.last_insert_rowid();
    Ok(Category {
        id,
        name: cat.name.clone(),
        icon: cat.icon.clone(),
        color: cat.color.clone(),
        sort_order: cat.sort_order,
        is_system: cat.is_system,
    })
}

pub fn list_subscriptions(conn: &Connection) -> Result<Vec<Subscription>> {
    let mut stmt = conn.prepare(
        "SELECT id, name, provider, category_id, icon, color, billing_cycle, custom_cycle_days,
                amount, currency, start_date, end_date, next_renewal_date, auto_renew, renewal_method,
                payment_method, plan_name, description, account_id, url, cancel_url, tags, notes,
                sort_order, is_archived, created_at, updated_at
         FROM subscriptions ORDER BY sort_order, id",
    )?;
    let rows = stmt.query_map([], |row| {
        Ok(Subscription {
            id: row.get(0)?,
            name: row.get(1)?,
            provider: row.get(2)?,
            category_id: row.get(3)?,
            icon: row.get(4)?,
            color: row.get(5)?,
            billing_cycle: row.get(6)?,
            custom_cycle_days: row.get(7)?,
            amount: row.get(8)?,
            currency: row.get(9)?,
            start_date: row.get(10)?,
            end_date: row.get(11)?,
            next_renewal_date: row.get(12)?,
            auto_renew: row.get::<_, i64>(13)? != 0,
            renewal_method: row.get(14)?,
            payment_method: row.get(15)?,
            plan_name: row.get(16)?,
            description: row.get(17)?,
            account_id: row.get(18)?,
            url: row.get(19)?,
            cancel_url: row.get(20)?,
            tags: row.get(21)?,
            notes: row.get(22)?,
            sort_order: row.get(23)?,
            is_archived: row.get::<_, i64>(24)? != 0,
            created_at: row.get(25)?,
            updated_at: row.get(26)?,
        })
    })?;
    rows.collect::<std::result::Result<Vec<_>, _>>().map_err(Into::into)
}

pub fn get_subscription(conn: &Connection, id: i64) -> Result<Subscription> {
    conn.query_row(
        "SELECT id, name, provider, category_id, icon, color, billing_cycle, custom_cycle_days,
                amount, currency, start_date, end_date, next_renewal_date, auto_renew, renewal_method,
                payment_method, plan_name, description, account_id, url, cancel_url, tags, notes,
                sort_order, is_archived, created_at, updated_at
         FROM subscriptions WHERE id = ?1",
        rusqlite::params![id],
        |row| {
            Ok(Subscription {
                id: row.get(0)?,
                name: row.get(1)?,
                provider: row.get(2)?,
                category_id: row.get(3)?,
                icon: row.get(4)?,
                color: row.get(5)?,
                billing_cycle: row.get(6)?,
                custom_cycle_days: row.get(7)?,
                amount: row.get(8)?,
                currency: row.get(9)?,
                start_date: row.get(10)?,
                end_date: row.get(11)?,
                next_renewal_date: row.get(12)?,
                auto_renew: row.get::<_, i64>(13)? != 0,
                renewal_method: row.get(14)?,
                payment_method: row.get(15)?,
                plan_name: row.get(16)?,
                description: row.get(17)?,
                account_id: row.get(18)?,
                url: row.get(19)?,
                cancel_url: row.get(20)?,
                tags: row.get(21)?,
                notes: row.get(22)?,
                sort_order: row.get(23)?,
                is_archived: row.get::<_, i64>(24)? != 0,
                created_at: row.get(25)?,
                updated_at: row.get(26)?,
            })
        },
    )
    .map_err(|e| if e == rusqlite::Error::QueryReturnedNoRows { DbError::NotFound } else { e.into() })
}

pub fn create_subscription(conn: &Connection, sub: &NewSubscription) -> Result<Subscription> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO subscriptions (name, provider, category_id, icon, color, billing_cycle,
            custom_cycle_days, amount, currency, start_date, end_date, next_renewal_date,
            auto_renew, renewal_method, payment_method, plan_name, description, account_id,
            url, cancel_url, tags, notes, sort_order, is_archived, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, ?19, ?20, ?21, ?22, ?23, ?24, ?25, ?26)",
        rusqlite::params![
            sub.name,
            sub.provider,
            sub.category_id,
            sub.icon,
            sub.color,
            sub.billing_cycle,
            sub.custom_cycle_days,
            sub.amount,
            sub.currency,
            sub.start_date,
            sub.end_date,
            sub.next_renewal_date,
            sub.auto_renew,
            sub.renewal_method,
            sub.payment_method,
            sub.plan_name,
            sub.description,
            sub.account_id,
            sub.url,
            sub.cancel_url,
            sub.tags,
            sub.notes,
            sub.sort_order,
            sub.is_archived,
            &now,
            &now,
        ],
    )?;
    let id = conn.last_insert_rowid();
    Ok(Subscription {
        id,
        name: sub.name.clone(),
        provider: sub.provider.clone(),
        category_id: sub.category_id,
        icon: sub.icon.clone(),
        color: sub.color.clone(),
        billing_cycle: sub.billing_cycle.clone(),
        custom_cycle_days: sub.custom_cycle_days,
        amount: sub.amount,
        currency: sub.currency.clone(),
        start_date: sub.start_date.clone(),
        end_date: sub.end_date.clone(),
        next_renewal_date: sub.next_renewal_date.clone(),
        auto_renew: sub.auto_renew,
        renewal_method: sub.renewal_method.clone(),
        payment_method: sub.payment_method.clone(),
        plan_name: sub.plan_name.clone(),
        description: sub.description.clone(),
        account_id: sub.account_id.clone(),
        url: sub.url.clone(),
        cancel_url: sub.cancel_url.clone(),
        tags: sub.tags.clone(),
        notes: sub.notes.clone(),
        sort_order: sub.sort_order,
        is_archived: sub.is_archived,
        created_at: now.clone(),
        updated_at: now,
    })
}

pub fn update_subscription(conn: &Connection, id: i64, sub: &NewSubscription) -> Result<Subscription> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "UPDATE subscriptions SET name=?1, provider=?2, category_id=?3, icon=?4, color=?5,
            billing_cycle=?6, custom_cycle_days=?7, amount=?8, currency=?9, start_date=?10,
            end_date=?11, next_renewal_date=?12, auto_renew=?13, renewal_method=?14,
            payment_method=?15, plan_name=?16, description=?17, account_id=?18, url=?19,
            cancel_url=?20, tags=?21, notes=?22, sort_order=?23, is_archived=?24, updated_at=?25
         WHERE id=?26",
        rusqlite::params![
            sub.name,
            sub.provider,
            sub.category_id,
            sub.icon,
            sub.color,
            sub.billing_cycle,
            sub.custom_cycle_days,
            sub.amount,
            sub.currency,
            sub.start_date,
            sub.end_date,
            sub.next_renewal_date,
            sub.auto_renew,
            sub.renewal_method,
            sub.payment_method,
            sub.plan_name,
            sub.description,
            sub.account_id,
            sub.url,
            sub.cancel_url,
            sub.tags,
            sub.notes,
            sub.sort_order,
            sub.is_archived,
            &now,
            id,
        ],
    )?;
    if conn.changes() == 0 {
        return Err(DbError::NotFound);
    }
    get_subscription(conn, id)
}

pub fn delete_subscription(conn: &Connection, id: i64) -> Result<()> {
    conn.execute("DELETE FROM subscriptions WHERE id = ?1", rusqlite::params![id])?;
    if conn.changes() == 0 {
        return Err(DbError::NotFound);
    }
    Ok(())
}

pub fn list_reminders(conn: &Connection, subscription_id: i64) -> Result<Vec<Reminder>> {
    let mut stmt = conn.prepare(
        "SELECT id, subscription_id, reminder_type, days_before, enabled, last_triggered_at, created_at
         FROM reminders WHERE subscription_id = ?1 ORDER BY id",
    )?;
    let rows = stmt.query_map(rusqlite::params![subscription_id], |row| {
        Ok(Reminder {
            id: row.get(0)?,
            subscription_id: row.get(1)?,
            reminder_type: row.get(2)?,
            days_before: row.get(3)?,
            enabled: row.get::<_, i64>(4)? != 0,
            last_triggered_at: row.get(5)?,
            created_at: row.get(6)?,
        })
    })?;
    rows.collect::<std::result::Result<Vec<_>, _>>().map_err(Into::into)
}

pub fn create_reminder(conn: &Connection, r: &NewReminder) -> Result<Reminder> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO reminders (subscription_id, reminder_type, days_before, enabled, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5)",
        rusqlite::params![r.subscription_id, r.reminder_type, r.days_before, r.enabled, &now],
    )?;
    let id = conn.last_insert_rowid();
    Ok(Reminder {
        id,
        subscription_id: r.subscription_id,
        reminder_type: r.reminder_type.clone(),
        days_before: r.days_before,
        enabled: r.enabled,
        last_triggered_at: None,
        created_at: now,
    })
}

pub fn delete_reminder(conn: &Connection, id: i64) -> Result<()> {
    conn.execute("DELETE FROM reminders WHERE id = ?1", rusqlite::params![id])?;
    if conn.changes() == 0 {
        return Err(DbError::NotFound);
    }
    Ok(())
}

pub fn set_reminder_triggered(conn: &Connection, id: i64) -> Result<()> {
    conn.execute(
        "UPDATE reminders SET last_triggered_at = ?1 WHERE id = ?2",
        rusqlite::params![Utc::now().to_rfc3339(), id],
    )?;
    Ok(())
}

pub fn list_payments(conn: &Connection, subscription_id: i64) -> Result<Vec<Payment>> {
    let mut stmt = conn.prepare(
        "SELECT id, subscription_id, amount, currency, paid_at, payment_method, notes, created_at
         FROM payments WHERE subscription_id = ?1 ORDER BY paid_at DESC",
    )?;
    let rows = stmt.query_map(rusqlite::params![subscription_id], |row| {
        Ok(Payment {
            id: row.get(0)?,
            subscription_id: row.get(1)?,
            amount: row.get(2)?,
            currency: row.get(3)?,
            paid_at: row.get(4)?,
            payment_method: row.get(5)?,
            notes: row.get(6)?,
            created_at: row.get(7)?,
        })
    })?;
    rows.collect::<std::result::Result<Vec<_>, _>>().map_err(Into::into)
}

pub fn create_payment(conn: &Connection, p: &NewPayment) -> Result<Payment> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO payments (subscription_id, amount, currency, paid_at, payment_method, notes, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        rusqlite::params![
            p.subscription_id,
            p.amount,
            p.currency,
            p.paid_at,
            p.payment_method,
            p.notes,
            &now,
        ],
    )?;
    let id = conn.last_insert_rowid();
    Ok(Payment {
        id,
        subscription_id: p.subscription_id,
        amount: p.amount,
        currency: p.currency.clone(),
        paid_at: p.paid_at.clone(),
        payment_method: p.payment_method.clone(),
        notes: p.notes.clone(),
        created_at: now,
    })
}

pub fn list_ai_providers(conn: &Connection) -> Result<Vec<AIProvider>> {
    let mut stmt = conn.prepare(
        "SELECT id, provider_type, display_name, api_key_encrypted, org_id, enabled,
                refresh_interval_sec, last_fetched_at, created_at
         FROM ai_providers ORDER BY id",
    )?;
    let rows = stmt.query_map([], |row| {
        Ok(AIProvider {
            id: row.get(0)?,
            provider_type: row.get(1)?,
            display_name: row.get(2)?,
            api_key_encrypted: row.get(3)?,
            org_id: row.get(4)?,
            enabled: row.get::<_, i64>(5)? != 0,
            refresh_interval_sec: row.get(6)?,
            last_fetched_at: row.get(7)?,
            created_at: row.get(8)?,
        })
    })?;
    rows.collect::<std::result::Result<Vec<_>, _>>().map_err(Into::into)
}

pub fn create_ai_provider(conn: &Connection, p: &NewAIProvider) -> Result<AIProvider> {
    let now = Utc::now().to_rfc3339();
    conn.execute(
        "INSERT INTO ai_providers (provider_type, display_name, api_key_encrypted, org_id, enabled, refresh_interval_sec, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        rusqlite::params![
            p.provider_type,
            p.display_name,
            p.api_key_encrypted,
            p.org_id,
            p.enabled,
            p.refresh_interval_sec,
            &now,
        ],
    )?;
    let id = conn.last_insert_rowid();
    Ok(AIProvider {
        id,
        provider_type: p.provider_type.clone(),
        display_name: p.display_name.clone(),
        api_key_encrypted: p.api_key_encrypted.clone(),
        org_id: p.org_id.clone(),
        enabled: p.enabled,
        refresh_interval_sec: p.refresh_interval_sec,
        last_fetched_at: None,
        created_at: now,
    })
}

pub fn delete_ai_provider(conn: &Connection, id: i64) -> Result<()> {
    conn.execute("DELETE FROM ai_providers WHERE id = ?1", rusqlite::params![id])?;
    if conn.changes() == 0 {
        return Err(DbError::NotFound);
    }
    Ok(())
}

pub fn save_ai_usage_snapshot(conn: &Connection, s: &AIUsageSnapshot) -> Result<()> {
    conn.execute(
        "INSERT INTO ai_usage_snapshots (provider_id, period_type, tokens_used, tokens_limit, cost_usd, model, fetched_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        rusqlite::params![
            s.provider_id,
            s.period_type,
            s.tokens_used,
            s.tokens_limit,
            s.cost_usd,
            s.model,
            s.fetched_at,
        ],
    )?;
    Ok(())
}

pub fn get_setting(conn: &Connection, key: &str) -> Result<Option<String>> {
    let result = conn.query_row(
        "SELECT value FROM settings WHERE key = ?1",
        rusqlite::params![key],
        |row| row.get(0),
    );
    match result {
        Ok(v) => Ok(Some(v)),
        Err(rusqlite::Error::QueryReturnedNoRows) => Ok(None),
        Err(e) => Err(e.into()),
    }
}

pub fn set_setting(conn: &Connection, key: &str, value: &str) -> Result<()> {
    conn.execute(
        "INSERT INTO settings (key, value) VALUES (?1, ?2) ON CONFLICT(key) DO UPDATE SET value = ?2",
        rusqlite::params![key, value],
    )?;
    Ok(())
}

pub fn get_all_settings(conn: &Connection) -> Result<HashMap<String, String>> {
    let mut stmt = conn.prepare("SELECT key, value FROM settings")?;
    let rows = stmt.query_map([], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))?;
    rows.collect::<std::result::Result<HashMap<_, _>, _>>().map_err(Into::into)
}
