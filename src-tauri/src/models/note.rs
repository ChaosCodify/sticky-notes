use serde::{Deserialize, Serialize};
use chrono::{DateTime, Utc};
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Note {
    pub id: String,
    pub content: String,
    pub color: String,
    pub x: i32,
    pub y: i32,
    pub width: i32,
    pub height: i32,
    pub pinned: bool,
    pub always_on_top: bool,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CreateNoteRequest {
    pub content: Option<String>,
    pub color: Option<String>,
    pub x: Option<i32>,
    pub y: Option<i32>,
    pub width: Option<i32>,
    pub height: Option<i32>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct UpdateNoteRequest {
    pub id: String,
    pub content: Option<String>,
    pub color: Option<String>,
    pub x: Option<i32>,
    pub y: Option<i32>,
    pub width: Option<i32>,
    pub height: Option<i32>,
    pub pinned: Option<bool>,
    pub always_on_top: Option<bool>,
}

impl Note {
    pub fn new(req: CreateNoteRequest) -> Self {
        let now = Utc::now();
        Self {
            id: Uuid::new_v4().to_string(),
            content: req.content.unwrap_or_default(),
            color: req.color.unwrap_or_else(|| "#fff9b1".to_string()),
            x: req.x.unwrap_or(100),
            y: req.y.unwrap_or(100),
            width: req.width.unwrap_or(250),
            height: req.height.unwrap_or(250),
            pinned: false,
            always_on_top: false,
            created_at: now,
            updated_at: now,
        }
    }
}
