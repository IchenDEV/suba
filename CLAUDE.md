# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Suba** is a desktop subscription/recurring payment tracker built with Next.js (frontend) and Tauri 2.x (desktop wrapper). The app helps users track subscriptions, monitor AI service usage, and manage renewal reminders.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Desktop**: Tauri 2.x with Rust backend
- **Database**: SQLite via rusqlite
- **UI Components**: Custom glass-morphism design system in `src/components/glass/`
- **Charts**: recharts for statistics visualization

## Common Commands

```bash
# Frontend development
npm run dev          # Start Next.js dev server
npm run build       # Build Next.js app for production
npm run lint        # Run ESLint

# Desktop app (Tauri)
npm run tauri dev   # Run Tauri in development mode
npm run tauri build # Build desktop app

# Rust/CLI
cargo build         # Build all workspace crates
cargo test          # Run Rust tests
cargo check        # Type-check Rust code

# Run specific crate
cargo run -p src-cli    # Run CLI binary
cargo test -p suba-core # Test core library
```

## Architecture

### Workspace Structure

```
├── src/                    # Next.js frontend
│   ├── app/               # Next.js App Router pages
│   │   ├── page.tsx       # Dashboard (home)
│   │   ├── subscriptions/
│   │   ├── statistics/
│   │   ├── ai-tracker/
│   │   └── settings/
│   ├── components/       # React components
│   │   ├── glass/         # Glass-morphism UI components
│   │   ├── dashboard/
│   │   ├── subscriptions/
│   │   ├── statistics/
│   │   ├── ai-tracker/
│   │   └── settings/
│   └── lib/              # Frontend utilities (commands.ts, types.ts, utils.ts)
├── src-tauri/             # Tauri desktop app
│   └── src/
│       ├── lib.rs        # Main entry, plugin setup, reminder scheduler
│       ├── commands.rs   # Tauri IPC commands
│       ├── ai_commands.rs# AI provider integration
│       └── tray.rs       # System tray setup
├── crates/
│   └── suba-core/        # Core Rust library
│       └── src/
│           ├── lib.rs    # Module exports
│           ├── models.rs # Database models (Subscription, Category, Reminder)
│           ├── db.rs     # SQLite operations
│           ├── reminder.rs # Reminder logic
│           ├── stats.rs  # Statistics calculations
│           ├── ai_tracker.rs
│           ├── currency.rs
│           └── import_export.rs
└── src-cli/              # Rust CLI binary
```

### Data Flow

1. **Frontend → Tauri**: React components invoke Tauri commands via `@tauri-apps/api`
2. **Tauri → Core**: Tauri commands call functions from `suba-core` crate
3. **Core → SQLite**: Core library handles all database operations via rusqlite

### Key Tauri Plugins

- `tauri-plugin-notification` - System notifications for reminders
- `tauri-plugin-dialog` - Native file dialogs
- `tauri-plugin-global-shortcut` - Keyboard shortcuts
- `tauri-plugin-autostart` - Launch on system startup
- `tauri-plugin-positioner` - Window positioning

## Database Schema

Core tables (defined in `crates/suba-core/src/db.rs`):
- `subscriptions` - Main subscription records
- `categories` - User-defined categories
- `reminders` - Per-subscription reminder settings
- `payments` - Payment history
- `settings` - App configuration (key-value store)

## Development Notes

- The Tauri app runs Next.js as its frontend (`devUrl: "http://localhost:3000"`)
- Reminder checking runs in a background thread every 30 minutes
- System tray is configured in `src-tauri/tauri.conf.json` with icon at `icons/icon.png`
