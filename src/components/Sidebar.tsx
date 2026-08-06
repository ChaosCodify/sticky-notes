import { useRef, useEffect } from 'react';
import { Note } from '../types/note';

interface SidebarProps {
  notes: Note[];
  pinnedNotes: Note[];
  unpinnedNotes: Note[];
  selectedNote: Note | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectNote: (note: Note) => void;
  onOpenNote: (note: Note) => void;
  onCreateNote: () => void;
  onDeleteNote: (noteId: string) => void;
  onTogglePin: (note: Note) => void;
  onOpenSettings: () => void;
  debugLog: string;
  onClearDebugLog: () => void;
  debugEnabled: boolean;
}

export function Sidebar({
  pinnedNotes,
  unpinnedNotes,
  selectedNote,
  searchQuery,
  onSearchChange,
  onOpenNote,
  onCreateNote,
  onDeleteNote,
  onTogglePin,
  onOpenSettings,
  debugLog,
  onClearDebugLog,
  debugEnabled,
}: SidebarProps) {
  const debugRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (debugRef.current) {
      debugRef.current.scrollTop = debugRef.current.scrollHeight;
    }
  }, [debugLog]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const renderNoteCard = (note: Note) => (
    <div
      key={note.id}
      className={`note-card ${selectedNote?.id === note.id ? 'active' : ''}`}
      onClick={() => onOpenNote(note)}
    >
      <div className="note-card-header">
        <div className="note-card-color" style={{ backgroundColor: note.color }} />
        <span className="note-card-date">{formatDate(note.updated_at)}</span>
      </div>
      <div className="note-card-content">
        {note.content || 'Empty note...'}
      </div>
      <div className="note-card-actions">
        <button
          className="note-card-btn"
          onClick={(e) => { e.stopPropagation(); onTogglePin(note); }}
          title={note.pinned ? 'Unpin' : 'Pin'}
        >
          {note.pinned ? '📌' : '📍'}
        </button>
        <button
          className="note-card-btn"
          onClick={(e) => { e.stopPropagation(); onDeleteNote(note.id); }}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-header-row">
          <h1>Sticky Notes</h1>
          <button className="settings-btn" onClick={onOpenSettings} title="Settings">⚙</button>
        </div>
        <div className="search-bar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="sidebar-actions">
        <button className="btn btn-primary" onClick={onCreateNote}>
          + New Note
        </button>
      </div>

      <div className="notes-list">
        {pinnedNotes.length > 0 && (
          <>
            <div className="notes-section-label">Pinned</div>
            {pinnedNotes.map(renderNoteCard)}
          </>
        )}
        {unpinnedNotes.length > 0 && (
          <>
            {pinnedNotes.length > 0 && (
              <div className="notes-section-label">Notes</div>
            )}
            {unpinnedNotes.map(renderNoteCard)}
          </>
        )}
        {pinnedNotes.length === 0 && unpinnedNotes.length === 0 && (
          <div className="notes-empty">
            {searchQuery ? 'No notes found' : 'No notes yet — click + New Note'}
          </div>
        )}
      </div>

      {debugEnabled && (
        <div className="debug-panel">
          <div className="debug-header">
            <span className="debug-title">Debug Log</span>
            <button className="debug-clear" onClick={onClearDebugLog} title="Clear">Clear</button>
          </div>
          <div className="debug-output" ref={debugRef}>
            {debugLog || 'No log entries yet.'}
          </div>
        </div>
      )}
    </div>
  );
}
