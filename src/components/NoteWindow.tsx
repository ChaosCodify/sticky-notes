import { useState, useEffect, useRef, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
import { Note } from '../types/note';
import { THEMES, getSavedTheme, saveTheme, getCurrentPalette, getFontSize, getFontFamily } from '../themes';

export default function NoteWindow() {
  const [note, setNote] = useState<Note | null>(null);
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#fff9b1');
  const [menuOpen, setMenuOpen] = useState(false);
  const win = getCurrentWindow();
  const loadedRef = useRef(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, winX: 0, winY: 0 });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const noteId = params.get('id');
    if (!noteId || loadedRef.current) return;
    loadedRef.current = true;
    invoke<Note>('get_note', { id: noteId })
      .then((n) => { if (n) { setNote(n); setContent(n.content); setColor(n.color); } })
      .catch(() => {});
  }, []);

  const saveNote = useCallback((c: string, co: string) => {
    if (note) invoke('update_note', { request: { id: note.id, content: c, color: co } }).catch(() => {});
  }, [note]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveNote(val, color), 400);
  };

  const handleThemeSelect = (themeId: string) => {
    saveTheme(themeId);
    const palette = themeId === 'dynamic' ? getCurrentPalette() : (THEMES.find(t => t.id === themeId)?.colors || []);
    if (palette.length > 0 && note) {
      const idx = parseInt(note.id.replace(/-/g, '').slice(0, 8), 16) % palette.length;
      const newColor = palette[idx];
      setColor(newColor);
      invoke('update_note', { request: { id: note.id, content, color: newColor } }).catch(() => {});
    }
    setMenuOpen(false);
  };

  const handleClose = async () => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    if (note) await invoke('update_note', { request: { id: note.id, content, color } }).catch(() => {});
    await win.destroy().catch(() => {});
  };

  // ── Dragging ──
  const handleTitlebarMouseDown = async (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.titlebar-icon') || (e.target as HTMLElement).closest('.close-btn')) return;
    try {
      const pos = await win.outerPosition();
      const scale = await win.scaleFactor();
      dragRef.current = { active: true, startX: e.screenX, startY: e.screenY, winX: pos.x / scale, winY: pos.y / scale };
    } catch {
      dragRef.current = { active: true, startX: e.screenX, startY: e.screenY, winX: 0, winY: 0 };
    }
    e.preventDefault();
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      win.setPosition(new LogicalPosition(
        dragRef.current.winX + (e.screenX - dragRef.current.startX),
        dragRef.current.winY + (e.screenY - dragRef.current.startY),
      )).catch(() => {});
    };
    const onUp = () => { dragRef.current.active = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
  }, []);

  if (!note) {
    return <div style={{ background: '#ccc', width: '100vw', height: '100vh' }} />;
  }

  const currentThemeName = getSavedTheme();
  const fontSize = getFontSize();
  const fontFamily = getFontFamily();

  return (
    <div className="note-window" style={{ backgroundColor: color }}>
      <div className="note-titlebar" onMouseDown={handleTitlebarMouseDown}>
        <div className="note-titlebar-left">
          <button className="titlebar-icon" onClick={() => setMenuOpen(!menuOpen)} title="Theme">⋯</button>
        </div>
        <div className="note-titlebar-right">
          <button className="close-btn" onClick={handleClose} title="Close">×</button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className="color-popup-overlay" onClick={() => setMenuOpen(false)} />
          <div className="theme-popup">
            {THEMES.map((t) => {
              const colors = t.id === 'dynamic' ? getCurrentPalette() : t.colors;
              return (
                <button
                  key={t.id}
                  className={`theme-popup-item ${currentThemeName === t.id ? 'active' : ''}`}
                  onClick={() => handleThemeSelect(t.id)}
                >
                  <div className="theme-popup-dots">
                    {colors.slice(0, 4).map((c, i) => (
                      <div key={i} className="theme-popup-dot" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="note-content">
        <textarea
          className="note-textarea"
          value={content}
          onChange={handleContentChange}
          placeholder="Type here..."
          autoFocus
          spellCheck={false}
          style={{ fontSize: fontSize + 'px', fontFamily }}
        />
      </div>
    </div>
  );
}
