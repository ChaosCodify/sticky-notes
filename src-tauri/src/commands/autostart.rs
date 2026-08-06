use winreg::enums::*;
use winreg::RegKey;

const APP_NAME: &str = "StickyNotes";

pub fn is_autostart_enabled() -> bool {
    let path = RegKey::predef(HKEY_CURRENT_USER)
        .open_subkey_with_flags(
            r"Software\Microsoft\Windows\CurrentVersion\Run",
            KEY_READ,
        );
    
    match path {
        Ok(key) => key.get_value::<String, _>(APP_NAME).is_ok(),
        Err(_) => false,
    }
}

pub fn set_autostart(enabled: bool) -> Result<(), String> {
    let hklm = RegKey::predef(HKEY_CURRENT_USER);
    let key = hklm
        .open_subkey_with_flags(
            r"Software\Microsoft\Windows\CurrentVersion\Run",
            KEY_WRITE,
        )
        .map_err(|e| format!("Failed to open registry key: {}", e))?;

    if enabled {
        let exe_path = std::env::current_exe()
            .map_err(|e| format!("Failed to get exe path: {}", e))?
            .to_string_lossy()
            .to_string();
        
        key.set_value(APP_NAME, &format!("\"{}\" --autostart", exe_path))
            .map_err(|e| format!("Failed to set registry value: {}", e))?;
    } else {
        key.delete_value(APP_NAME)
            .map_err(|e| format!("Failed to delete registry value: {}", e))?;
    }

    Ok(())
}

#[tauri::command]
pub fn get_autostart_enabled() -> Result<bool, String> {
    Ok(is_autostart_enabled())
}

#[tauri::command]
pub fn set_autostart_enabled(enabled: bool) -> Result<(), String> {
    set_autostart(enabled)
}
