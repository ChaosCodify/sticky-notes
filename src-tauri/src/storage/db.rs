use rusqlite::{Connection, Result, params};
use std::sync::Mutex;
use crate::models::note::Note;

pub struct Database {
    conn: Mutex<Connection>,
}

impl Database {
    pub fn new(db_path: &std::path::Path) -> Result<Self> {
        let conn = Connection::open(db_path)?;
        
        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS notes (
                id TEXT PRIMARY KEY,
                content TEXT NOT NULL DEFAULT '',
                color TEXT NOT NULL DEFAULT '#fff9b1',
                x INTEGER NOT NULL DEFAULT 100,
                y INTEGER NOT NULL DEFAULT 100,
                width INTEGER NOT NULL DEFAULT 250,
                height INTEGER NOT NULL DEFAULT 250,
                pinned INTEGER NOT NULL DEFAULT 0,
                always_on_top INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );"
        )?;

        Ok(Self {
            conn: Mutex::new(conn),
        })
    }

    pub fn get_all_notes(&self) -> Result<Vec<Note>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT id, content, color, x, y, width, height, pinned, always_on_top, created_at, updated_at 
             FROM notes ORDER BY updated_at DESC"
        )?;

        let notes = stmt.query_map([], |row| {
            Ok(Note {
                id: row.get(0)?,
                content: row.get(1)?,
                color: row.get(2)?,
                x: row.get(3)?,
                y: row.get(4)?,
                width: row.get(5)?,
                height: row.get(6)?,
                pinned: row.get::<_, i32>(7)? != 0,
                always_on_top: row.get::<_, i32>(8)? != 0,
                created_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
                updated_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(10)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
            })
        })?.collect::<Result<Vec<_>>>()?;

        Ok(notes)
    }

    pub fn get_note(&self, id: &str) -> Result<Option<Note>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT id, content, color, x, y, width, height, pinned, always_on_top, created_at, updated_at 
             FROM notes WHERE id = ?1"
        )?;

        let mut notes = stmt.query_map(params![id], |row| {
            Ok(Note {
                id: row.get(0)?,
                content: row.get(1)?,
                color: row.get(2)?,
                x: row.get(3)?,
                y: row.get(4)?,
                width: row.get(5)?,
                height: row.get(6)?,
                pinned: row.get::<_, i32>(7)? != 0,
                always_on_top: row.get::<_, i32>(8)? != 0,
                created_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
                updated_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(10)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
            })
        })?;

        Ok(notes.next().transpose()?)
    }

    pub fn create_note(&self, note: &Note) -> Result<()> {
        let conn = self.conn.lock().unwrap();
        conn.execute(
            "INSERT INTO notes (id, content, color, x, y, width, height, pinned, always_on_top, created_at, updated_at) 
             VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11)",
            params![
                note.id,
                note.content,
                note.color,
                note.x,
                note.y,
                note.width,
                note.height,
                note.pinned as i32,
                note.always_on_top as i32,
                note.created_at.to_rfc3339(),
                note.updated_at.to_rfc3339(),
            ],
        )?;
        Ok(())
    }

    pub fn update_note(&self, id: &str, content: Option<&str>, color: Option<&str>, 
                       x: Option<i32>, y: Option<i32>, width: Option<i32>, height: Option<i32>,
                       pinned: Option<bool>, always_on_top: Option<bool>) -> Result<bool> {
        let conn = self.conn.lock().unwrap();
        
        let mut sets = Vec::new();
        let mut values: Vec<Box<dyn rusqlite::types::ToSql>> = Vec::new();
        
        if let Some(c) = content {
            sets.push("content = ?".to_string());
            values.push(Box::new(c.to_string()));
        }
        if let Some(c) = color {
            sets.push("color = ?".to_string());
            values.push(Box::new(c.to_string()));
        }
        if let Some(v) = x {
            sets.push("x = ?".to_string());
            values.push(Box::new(v));
        }
        if let Some(v) = y {
            sets.push("y = ?".to_string());
            values.push(Box::new(v));
        }
        if let Some(v) = width {
            sets.push("width = ?".to_string());
            values.push(Box::new(v));
        }
        if let Some(v) = height {
            sets.push("height = ?".to_string());
            values.push(Box::new(v));
        }
        if let Some(v) = pinned {
            sets.push("pinned = ?".to_string());
            values.push(Box::new(v as i32));
        }
        if let Some(v) = always_on_top {
            sets.push("always_on_top = ?".to_string());
            values.push(Box::new(v as i32));
        }
        
        if sets.is_empty() {
            return Ok(false);
        }
        
        sets.push("updated_at = ?".to_string());
        values.push(Box::new(chrono::Utc::now().to_rfc3339()));
        
        let sql = format!("UPDATE notes SET {} WHERE id = ?", sets.join(", "));
        values.push(Box::new(id.to_string()));
        
        let params_ref: Vec<&dyn rusqlite::types::ToSql> = values.iter().map(|v| v.as_ref()).collect();
        let rows = conn.execute(&sql, params_ref.as_slice())?;
        
        Ok(rows > 0)
    }

    pub fn delete_note(&self, id: &str) -> Result<bool> {
        let conn = self.conn.lock().unwrap();
        let rows = conn.execute("DELETE FROM notes WHERE id = ?1", params![id])?;
        Ok(rows > 0)
    }

    pub fn search_notes(&self, query: &str) -> Result<Vec<Note>> {
        let conn = self.conn.lock().unwrap();
        let mut stmt = conn.prepare(
            "SELECT id, content, color, x, y, width, height, pinned, always_on_top, created_at, updated_at 
             FROM notes WHERE content LIKE ?1 ORDER BY updated_at DESC"
        )?;

        let search_pattern = format!("%{}%", query);
        let notes = stmt.query_map(params![search_pattern], |row| {
            Ok(Note {
                id: row.get(0)?,
                content: row.get(1)?,
                color: row.get(2)?,
                x: row.get(3)?,
                y: row.get(4)?,
                width: row.get(5)?,
                height: row.get(6)?,
                pinned: row.get::<_, i32>(7)? != 0,
                always_on_top: row.get::<_, i32>(8)? != 0,
                created_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(9)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
                updated_at: chrono::DateTime::parse_from_rfc3339(&row.get::<_, String>(10)?)
                    .unwrap_or_default()
                    .with_timezone(&chrono::Utc),
            })
        })?.collect::<Result<Vec<_>>>()?;

        Ok(notes)
    }
}
