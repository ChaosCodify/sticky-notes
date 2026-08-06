use tauri::Manager;

#[tauri::command]
pub async fn open_note_window(app: tauri::AppHandle, note_id: String) -> Result<(), String> {
    let label = format!("note-{}", note_id);
    
    // If window already exists, just focus it
    if let Some(window) = app.get_webview_window(&label) {
        window.show().map_err(|e| e.to_string())?;
        window.set_focus().map_err(|e| e.to_string())?;
        return Ok(());
    }

    let app_handle = app.clone();
    let note_id_owned = note_id.clone();
    let label_owned = label.clone();

    tauri::async_runtime::spawn(async move {
        let result = tauri::WebviewWindowBuilder::new(
            &app_handle,
            &label_owned,
            tauri::WebviewUrl::App(format!("note.html?id={}", note_id_owned).into()),
        )
        .title("Note")
        .inner_size(280.0, 320.0)
        .min_inner_size(180.0, 120.0)
        .decorations(false)
        .transparent(true)
        .always_on_top(false)
        .resizable(true)
        .build();

        match result {
            Ok(_window) => {
                super::debug::log(&format!("Note window created: {}", label_owned));
            }
            Err(e) => {
                super::debug::log(&format!("Failed to create note window {}: {}", label_owned, e));
            }
        }
    });

    Ok(())
}

#[tauri::command]
pub fn close_note_window(app: tauri::AppHandle, note_id: String) -> Result<(), String> {
    let label = format!("note-{}", note_id);
    if let Some(window) = app.get_webview_window(&label) {
        window.destroy().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn toggle_note_on_top(app: tauri::AppHandle, note_id: String, always_on_top: bool) -> Result<(), String> {
    let label = format!("note-{}", note_id);
    if let Some(window) = app.get_webview_window(&label) {
        window.set_always_on_top(always_on_top).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn focus_note_window(app: tauri::AppHandle, note_id: String) -> Result<(), String> {
    let label = format!("note-{}", note_id);
    if let Some(window) = app.get_webview_window(&label) {
        window.show().map_err(|e| e.to_string())?;
        window.set_focus().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn quit_app(app: tauri::AppHandle) -> Result<(), String> {
    super::debug::log("quit_app called — destroying all windows and exiting");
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
    Ok(())
}
