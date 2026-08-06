pub mod models;
pub mod storage;
pub mod commands;
pub mod state;

use state::AppState;
use storage::db::Database;
use std::sync::Arc;
use tauri::{Manager, Emitter};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    commands::debug::log("=== Sticky Notes starting ===");

    let app_data_dir = dirs::config_dir()
        .unwrap_or_else(|| std::path::PathBuf::from("."))
        .join("sticky-notes");
    
    std::fs::create_dir_all(&app_data_dir).expect("Failed to create app data directory");
    
    let db_path = app_data_dir.join("notes.db");
    let db = Database::new(&db_path).expect("Failed to initialize database");
    let db = Arc::new(db);

    commands::debug::log(&format!("DB path: {:?}", db_path));

    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .manage(AppState { db })
        .invoke_handler(tauri::generate_handler![
            commands::notes::get_all_notes,
            commands::notes::get_note,
            commands::notes::create_note,
            commands::notes::update_note,
            commands::notes::delete_note,
            commands::notes::search_notes,
            commands::window::open_note_window,
            commands::window::close_note_window,
            commands::window::toggle_note_on_top,
            commands::window::focus_note_window,
            commands::autostart::get_autostart_enabled,
            commands::autostart::set_autostart_enabled,
            commands::debug::debug_log,
            commands::debug::read_debug_log,
            commands::debug::clear_debug_log,
            commands::window::quit_app,
        ])
        .setup(|app| {
            commands::debug::log("App setup starting");
            
            use tauri::tray::{TrayIconBuilder, MouseButton, MouseButtonState};
            use tauri::menu::{Menu, MenuItem};
            
            let show_main = MenuItem::with_id(app, "show_main", "Show Notes", true, None::<&str>)?;
            let new_note = MenuItem::with_id(app, "new_note", "New Note", true, None::<&str>)?;
            let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
            
            let menu = Menu::with_items(app, &[&show_main, &new_note, &quit])?;
            
            let _tray = TrayIconBuilder::new()
                .icon(app.default_window_icon().unwrap().clone())
                .menu(&menu)
                .tooltip("Sticky Notes")
                .on_menu_event(move |app, event| match event.id.as_ref() {
                    "show_main" => {
                        commands::debug::log("Tray: Show Notes clicked");
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                    "new_note" => {
                        commands::debug::log("Tray: New Note clicked");
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                            let _ = window.emit("create-new-note", ());
                        }
                    }
                    "quit" => {
                        commands::debug::log("Tray: Quit clicked — destroying all windows and exiting");
                        // Destroy all note windows
                        let windows = app.webview_windows();
                        for (label, w) in windows.iter() {
                            if label.starts_with("note-") {
                                let _ = w.destroy();
                            }
                        }
                        // Destroy main window
                        if let Some(main) = app.get_webview_window("main") {
                            let _ = main.destroy();
                        }
                        app.exit(0);
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let tauri::tray::TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        commands::debug::log("Tray: Left click");
                        let app = tray.app_handle();
                        if let Some(window) = app.get_webview_window("main") {
                            let _ = window.show();
                            let _ = window.set_focus();
                        }
                    }
                })
                .build(app)?;
            
            // When main window closes, destroy all note windows
            if let Some(main_window) = app.get_webview_window("main") {
                let app_handle = app.handle().clone();
                main_window.on_window_event(move |event| {
                    if let tauri::WindowEvent::CloseRequested { .. } = event {
                        let windows = app_handle.webview_windows();
                        for (label, w) in windows.iter() {
                            if label.starts_with("note-") {
                                let _ = w.destroy();
                            }
                        }
                    }
                });
            }

            commands::debug::log("App setup complete");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
