use tauri::State;
use crate::models::note::{Note, CreateNoteRequest, UpdateNoteRequest};

#[tauri::command]
pub fn get_all_notes(state: State<'_, crate::state::AppState>) -> Result<Vec<Note>, String> {
    state.db.get_all_notes().map_err(|e| e.to_string())
}

#[tauri::command]
pub fn get_note(state: State<'_, crate::state::AppState>, id: String) -> Result<Option<Note>, String> {
    state.db.get_note(&id).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn create_note(state: State<'_, crate::state::AppState>, request: CreateNoteRequest) -> Result<Note, String> {
    let note = Note::new(request);
    state.db.create_note(&note).map_err(|e| e.to_string())?;
    Ok(note)
}

#[tauri::command]
pub fn update_note(state: State<'_, crate::state::AppState>, request: UpdateNoteRequest) -> Result<bool, String> {
    state.db.update_note(
        &request.id,
        request.content.as_deref(),
        request.color.as_deref(),
        request.x,
        request.y,
        request.width,
        request.height,
        request.pinned,
        request.always_on_top,
    ).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn delete_note(state: State<'_, crate::state::AppState>, id: String) -> Result<bool, String> {
    state.db.delete_note(&id).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn search_notes(state: State<'_, crate::state::AppState>, query: String) -> Result<Vec<Note>, String> {
    state.db.search_notes(&query).map_err(|e| e.to_string())
}
