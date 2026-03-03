mod commands;
mod ai_commands;
mod tray;

use tauri_plugin_notification::NotificationExt;

fn check_and_notify(app: &tauri::AppHandle) {
    use suba_core::{db, reminder};

    let Ok(conn) = db::open_db() else { return };
    let Ok(subs) = db::list_subscriptions(&conn) else { return };

    let mut all_reminders = Vec::new();
    for sub in &subs {
        if let Ok(reminders) = db::list_reminders(&conn, sub.id) {
            all_reminders.extend(reminders);
        }
    }

    let pending = reminder::check_reminders(&subs, &all_reminders);

    for p in &pending {
        let _ = app
            .notification()
            .builder()
            .title("Suba - 订阅提醒")
            .body(&p.message)
            .show();

        let _ = db::set_reminder_triggered(&conn, p.reminder.id);
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            None,
        ))
        .plugin(tauri_plugin_positioner::init())
        .setup(|app| {
            let handle = app.handle().clone();

            tray::setup_tray(&handle).expect("failed to setup tray");

            let reminder_handle = handle.clone();
            std::thread::spawn(move || {
                loop {
                    check_and_notify(&reminder_handle);
                    std::thread::sleep(std::time::Duration::from_secs(1800));
                }
            });

            check_and_notify(&handle);

            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_subscriptions,
            commands::get_categories,
            commands::save_subscription,
            commands::update_subscription_cmd,
            commands::delete_subscription,
            commands::get_stats,
            commands::get_ai_providers,
            commands::get_settings,
            commands::save_setting,
            commands::get_reminders,
            commands::create_reminder_cmd,
            commands::get_payments,
            commands::check_reminders_now,
            ai_commands::fetch_ai_usage,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
