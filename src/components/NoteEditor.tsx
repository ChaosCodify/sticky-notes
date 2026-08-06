import { useState, useEffect, useCallback } from 'react';
import { Note, THEMES, ThemeName } from '../types/note';

interface NoteEditorProps {
  note: Note;
  theme: ThemeName;
  onUpdate: (note: Note) => void;
  onDelete: (noteId: string) => void;
}

export function NoteEditor({ note, theme, onUpdate, onDelete }: NoteEditorProps) {
  const [content, setContent] = useState(note.content);
  const [color, setColor] = useState(note.color);
  const [saveTimeout, setSaveTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setContent(note.content);
    setColor(note.color);
  }, [note.id, note.content, note.color]);

  const debouncedUpdate = useCallback((newContent: string) => {
    if (saveTimeout) {
      clearTimeout(saveTimeout);
    }
    const timeout = setTimeout(() => {
      onUpdate({ ...note, content: newContent, color });
    }, 500);
    setSaveTimeout(timeout);
  }, [note, color, onUpdate, saveTimeout]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    debouncedUpdate(newContent);
  };

  const handleColorChange = (newColor: string) => {
    setColor(newColor);
    onUpdate({ ...note, content, color: newColor });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="note-editor" style={{ backgroundColor: `${color}08` }}>
      <div className="note-editor-header">
        <h2>Note</h2>
        <div className="color-picker">
          {THEMES[theme].map((colorOption) => (
            <button
              key={colorOption.value}
              className={`color-option ${color === colorOption.value ? 'active' : ''}`}
              style={{ backgroundColor: colorOption.value }}
              onClick={() => handleColorChange(colorOption.value)}
              title={colorOption.name}
            />
          ))}
        </div>
      </div>

      <textarea
        value={content}
        onChange={handleContentChange}
        placeholder="Start typing your note..."
        style={{ backgroundColor: `${color}15`, borderColor: `${color}40` }}
      />

      <div className="note-editor-footer">
        <span>Last updated: {formatDate(note.updated_at)}</span>
        <div className="note-editor-actions">
          <button
            className="btn btn-secondary"
            onClick={() => onUpdate({ ...note, pinned: !note.pinned })}
          >
            {note.pinned ? '📌 Unpin' : '📍 Pin'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onUpdate({ ...note, always_on_top: !note.always_on_top })}
          >
            {note.always_on_top ? '📌 On Top' : '📌 Float'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onDelete(note.id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}
