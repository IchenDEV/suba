use clap::{Parser, Subcommand};
use colored::Colorize;
use comfy_table::Table;
use suba_core::{db, stats, currency, import_export};

#[derive(Parser)]
#[command(name = "suba", version = "0.1.0", about = "Suba - 订阅管理工具")]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// 列出所有订阅
    List {
        /// 按分类筛选
        #[arg(short, long)]
        category: Option<String>,
        /// 按状态筛选 (active/expired/archived)
        #[arg(short, long)]
        status: Option<String>,
    },
    /// 查看订阅详情
    Show {
        /// 订阅 ID
        id: i64,
    },
    /// 支出统计
    Stats {
        /// 统计周期: month/year/all
        #[arg(short, long, default_value = "month")]
        period: String,
    },
    /// 查看即将到期提醒
    Remind,
    /// AI 额度查询
    Ai {
        /// Provider 名称
        #[arg(short, long)]
        provider: Option<String>,
    },
    /// 导出数据
    Export {
        /// 输出文件路径 (.csv or .json)
        file: String,
    },
    /// 导入数据
    Import {
        /// 输入文件路径 (.csv or .json)
        file: String,
    },
    /// 查看/修改设置
    Config {
        /// 设置键名
        key: Option<String>,
        /// 设置值
        value: Option<String>,
    },
}

fn main() {
    let cli = Cli::parse();

    let conn = match db::open_db() {
        Ok(c) => c,
        Err(e) => {
            eprintln!("{} {}", "Error:".red(), e);
            std::process::exit(1);
        }
    };

    match cli.command {
        Commands::List { category, status } => cmd_list(&conn, category, status),
        Commands::Show { id } => cmd_show(&conn, id),
        Commands::Stats { period } => cmd_stats(&conn, &period),
        Commands::Remind => cmd_remind(&conn),
        Commands::Ai { provider } => cmd_ai(&conn, provider),
        Commands::Export { file } => cmd_export(&conn, &file),
        Commands::Import { file } => cmd_import(&conn, &file),
        Commands::Config { key, value } => cmd_config(&conn, key, value),
    }
}

fn cmd_list(conn: &rusqlite::Connection, _category: Option<String>, _status: Option<String>) {
    let subs = db::list_subscriptions(conn).unwrap_or_default();
    if subs.is_empty() {
        println!("{}", "没有找到订阅。使用 Suba 桌面应用添加订阅。".yellow());
        return;
    }

    let mut table = Table::new();
    table.set_header(vec!["ID", "名称", "套餐", "金额", "周期", "下次续费", "状态"]);

    for sub in &subs {
        if sub.is_archived {
            continue;
        }
        let cycle = match sub.billing_cycle.as_str() {
            "monthly" => "月付",
            "yearly" => "年付",
            "quarterly" => "季付",
            "weekly" => "周付",
            "lifetime" => "终身",
            _ => &sub.billing_cycle,
        };
        let status = if sub.is_archived { "已归档" } else { "活跃" };
        let amount = currency::format_currency(sub.amount, &sub.currency);

        table.add_row(vec![
            &sub.id.to_string(),
            &sub.name,
            sub.plan_name.as_deref().unwrap_or("-"),
            &amount,
            cycle,
            sub.next_renewal_date.as_deref().unwrap_or("-"),
            status,
        ]);
    }

    println!("{table}");
}

fn cmd_show(conn: &rusqlite::Connection, id: i64) {
    match db::get_subscription(conn, id) {
        Ok(sub) => {
            println!("{} {}", "订阅详情:".bold(), sub.name.bold().cyan());
            println!("  ID:        {}", sub.id);
            println!("  服务商:    {}", sub.provider.as_deref().unwrap_or("-"));
            println!("  套餐:      {}", sub.plan_name.as_deref().unwrap_or("-"));
            println!(
                "  金额:      {}",
                currency::format_currency(sub.amount, &sub.currency)
            );
            println!("  周期:      {}", sub.billing_cycle);
            println!("  下次续费:  {}", sub.next_renewal_date.as_deref().unwrap_or("-"));
            println!("  自动续费:  {}", if sub.auto_renew { "是" } else { "否" });
            println!("  网址:      {}", sub.url.as_deref().unwrap_or("-"));
            if let Some(notes) = &sub.notes {
                println!("  备注:      {}", notes);
            }
        }
        Err(e) => eprintln!("{} {}", "Error:".red(), e),
    }
}

fn cmd_stats(conn: &rusqlite::Connection, _period: &str) {
    let subs = db::list_subscriptions(conn).unwrap_or_default();
    let active: Vec<_> = subs.into_iter().filter(|s| !s.is_archived).collect();
    let monthly = stats::monthly_spending(&active);

    println!("{}", "📊 订阅支出统计".bold());
    println!("  活跃订阅:  {} 个", active.len().to_string().cyan());
    println!("  月度支出:  {}", format!("¥{:.2}", monthly).green());
    println!("  年度支出:  {}", format!("¥{:.2}", monthly * 12.0).green());

    let by_cat = stats::spending_by_category(&active);
    if !by_cat.is_empty() {
        println!("\n{}", "分类支出:".bold());
        for cat in &by_cat {
            println!("  {} ¥{:.2}/月", cat.category_name, cat.total);
        }
    }
}

fn cmd_remind(conn: &rusqlite::Connection) {
    let subs = db::list_subscriptions(conn).unwrap_or_default();

    // Check upcoming renewals
    let upcoming = stats::upcoming_renewals(&subs, 30);
    if upcoming.is_empty() {
        println!("{}", "近 30 天内无到期订阅 ✓".green());
    } else {
        println!("{}", "🔔 即将到期的订阅:".bold().yellow());
        for sub in upcoming {
            let days = if let Some(ref d) = sub.next_renewal_date {
                chrono::NaiveDate::parse_from_str(d, "%Y-%m-%d")
                    .map(|nd| (nd - chrono::Utc::now().date_naive()).num_days())
                    .unwrap_or(0)
            } else {
                0
            };
            let amount = currency::format_currency(sub.amount, &sub.currency);
            let urgency = if days <= 3 {
                "🔴"
            } else if days <= 7 {
                "🟠"
            } else if days <= 14 {
                "🟡"
            } else {
                "🟢"
            };
            println!("  {} {} - {} ({}天后)", urgency, sub.name, amount, days);
        }
    }
}

fn cmd_ai(_conn: &rusqlite::Connection, _provider: Option<String>) {
    println!("{}", "AI 额度查询功能需要配置 API Key。请在 Suba 桌面应用中配置。".yellow());
}

fn cmd_export(conn: &rusqlite::Connection, file: &str) {
    let subs = db::list_subscriptions(conn).unwrap_or_default();
    let path = std::path::Path::new(file);
    let result = if file.ends_with(".json") {
        import_export::export_json(&subs, path)
    } else {
        import_export::export_csv(&subs, path)
    };
    match result {
        Ok(()) => println!("{} 已导出 {} 条订阅到 {}", "✓".green(), subs.len(), file),
        Err(e) => eprintln!("{} {}", "导出失败:".red(), e),
    }
}

fn cmd_import(_conn: &rusqlite::Connection, file: &str) {
    let path = std::path::Path::new(file);
    if file.ends_with(".json") {
        match import_export::import_json(path) {
            Ok(subs) => println!("{} 已读取 {} 条订阅", "✓".green(), subs.len()),
            Err(e) => eprintln!("{} {}", "导入失败:".red(), e),
        }
    } else {
        println!("{}", "目前仅支持 JSON 格式导入".yellow());
    }
}

fn cmd_config(conn: &rusqlite::Connection, key: Option<String>, value: Option<String>) {
    match (key, value) {
        (Some(k), Some(v)) => match db::set_setting(conn, &k, &v) {
            Ok(()) => println!("{} {} = {}", "✓".green(), k, v),
            Err(e) => eprintln!("{} {}", "Error:".red(), e),
        },
        (Some(k), None) => match db::get_setting(conn, &k) {
            Ok(Some(v)) => println!("{} = {}", k, v),
            Ok(None) => println!("{} (未设置)", k.yellow()),
            Err(e) => eprintln!("{} {}", "Error:".red(), e),
        },
        (None, _) => match db::get_all_settings(conn) {
            Ok(settings) => {
                println!("{}", "当前设置:".bold());
                let mut keys: Vec<_> = settings.keys().collect();
                keys.sort();
                for k in keys {
                    println!("  {} = {}", k.cyan(), settings[k]);
                }
            }
            Err(e) => eprintln!("{} {}", "Error:".red(), e),
        },
    }
}
