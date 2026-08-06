use std::fs::OpenOptions;
use std::io::Write;
use std::path::PathBuf;

fn get_log_path() -> PathBuf {
    let exe_path = std::env::current_exe().unwrap_or_else(|_| PathBuf::from("."));
    let exe_dir = exe_path.parent().unwrap_or(std::path::Path::new("."));
    exe_dir.join("sticky-notes-debug.log")
}

pub fn log(msg: &str) {
    let path = get_log_path();
    let mut file = OpenOptions::new()
        .create(true)
        .append(true)
        .open(&path)
        .unwrap_or_else(|_| panic!("Cannot open log file: {:?}", path));
    let timestamp = chrono::Utc::now().format("%H:%M:%S%.3f");
    let _ = writeln!(file, "[{}] {}", timestamp, msg);
}

#[tauri::command]
pub fn debug_log(msg: String) -> Result<(), String> {
    log(&msg);
    Ok(())
}

#[tauri::command]
pub fn read_debug_log() -> Result<String, String> {
    let path = get_log_path();
    std::fs::read_to_string(&path).map_err(|e| format!("Failed to read log: {}", e))
}

#[tauri::command]
pub fn clear_debug_log() -> Result<(), String> {
    let path = get_log_path();
    std::fs::write(&path, "").map_err(|e| format!("Failed to clear log: {}", e))
}
