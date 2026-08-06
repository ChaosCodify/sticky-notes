import { useState, useEffect, useCallback } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { Note } from './types/note';
import { Sidebar } from './components/Sidebar';
import { TitleBar } from './components/TitleBar';
import { Settings } from './components/Settings';
import { CloseDialog } from './components/CloseDialog';
import { getNoteColor, getCurrentPalette, getDebugEnabled, getCloseBehavior, saveCloseBehavior } from './themes';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [debugLog, setDebugLog] = useState('');
  const [debugEnabled, setDebugEnabled] = useState(getDebugEnabled());
  const [closeDialogOpen, setCloseDialogOpen] = useState(false);
  const [pendingCloseRemember, setPendingCloseRemember] = useState(false);

  const loadNotes = useCallback(async () => {
    try {
      const loadedNotes = await invoke<Note[]>('get_all_notes');
      setNotes(loadedNotes);
    } catch (error) {
      console.error('Failed to load notes:', error);
    }
  }, []);

  const loadDebugLog = useCallback(async () => {
    if (!debugEnabled) return;
    try {
      const log = await invoke<string>('read_debug_log');
      setDebugLog(log);
    } catch {}
  }, [debugEnabled]);

  useEffect(() => {
    loadNotes();
    if (debugEnabled) loadDebugLog();
    const unlisten = listen('create-new-note', () => { handleCreateNote(); });
    return () => { unlisten.then(fn => fn()); };
  }, [loadNotes, debugEnabled]);

  useEffect(() => {
    const onFocus = () => {
      loadNotes();
      if (debugEnabled) loadDebugLog();
    };
    window.addEventListener('focus', onFocus);
    return () => { window.removeEventListener('focus', onFocus); };
  }, [loadNotes, loadDebugLog, debugEnabled]);

  const handleCreateNote = useCallback(async () => {
    try {
      const request = { content: '', color: getNoteColor(notes.length) };
      const newNote = await invoke<Note>('create_note', { request });
      setNotes(prev => [newNote, ...prev]);
      await invoke('open_note_window', { noteId: newNote.id });
    } catch (error) {
      console.error('Failed to create note:', error);
    }
  }, [notes.length]);

  const handleOpenNote = useCallback(async (note: Note) => {
    try {
      await invoke('open_note_window', { noteId: note.id });
    } catch (error) {
      console.error('Failed to open note:', error);
    }
  }, []);

  const handleDeleteNote = useCallback(async (noteId: string) => {
    try {
      await invoke('close_note_window', { noteId });
      await invoke('delete_note', { id: noteId });
      setNotes(prev => prev.filter(n => n.id !== noteId));
      if (selectedNote?.id === noteId) setSelectedNote(null);
    } catch (error) {
      console.error('Failed to delete note:', error);
    }
  }, [selectedNote]);

  const handleTogglePin = useCallback(async (note: Note) => {
    try {
      const newPinned = !note.pinned;
      await invoke('update_note', { request: { id: note.id, pinned: newPinned } });
      setNotes(prev => prev.map(n => n.id === note.id ? { ...n, pinned: newPinned } : n));
    } catch (error) {
      console.error('Failed to toggle pin:', error);
    }
  }, []);

  const handleThemeChange = useCallback(async () => {
    const palette = getCurrentPalette();
    if (palette.length === 0) return;
    const updates = notes.map((note, i) =>
      invoke('update_note', { request: { id: note.id, color: palette[i % palette.length] } })
    );
    await Promise.all(updates);
    setNotes(prev => prev.map((note, i) => ({ ...note, color: palette[i % palette.length] })));
  }, [notes]);

  const handleClearDebugLog = useCallback(async () => {
    try {
      await invoke('clear_debug_log');
      setDebugLog('');
    } catch {}
  }, []);

  const handleDebugToggle = useCallback((enabled: boolean) => {
    setDebugEnabled(enabled);
    if (enabled) {
      loadDebugLog();
    } else {
      setDebugLog('');
    }
  }, [loadDebugLog]);

  const handleTitleBarClose = useCallback(async () => {
    const behavior = getCloseBehavior();
    if (behavior === 'minimize') {
      try { await invoke('debug_log', { msg: 'Minimizing to tray' }); } catch {}
      const win = (await import('@tauri-apps/api/window')).getCurrentWindow();
      await win.hide();
      return;
    }
    if (behavior === 'quit') {
      try { await invoke('quit_app'); } catch {}
      return;
    }
    // 'ask' — show dialog
    setCloseDialogOpen(true);
  }, []);

  const handleDialogMinimize = useCallback(async () => {
    if (pendingCloseRemember) {
      saveCloseBehavior('minimize');
    }
    setCloseDialogOpen(false);
    setPendingCloseRemember(false);
    try { await invoke('debug_log', { msg: 'Minimizing to tray' }); } catch {}
    const win = (await import('@tauri-apps/api/window')).getCurrentWindow();
    await win.hide();
  }, [pendingCloseRemember]);

  const handleDialogQuit = useCallback(async () => {
    if (pendingCloseRemember) {
      saveCloseBehavior('quit');
    }
    setCloseDialogOpen(false);
    setPendingCloseRemember(false);
    try { await invoke('quit_app'); } catch {}
  }, [pendingCloseRemember]);

  const handleDialogCancel = useCallback(() => {
    setCloseDialogOpen(false);
    setPendingCloseRemember(false);
  }, []);

  const filteredNotes = notes.filter(note =>
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedNotes = filteredNotes.filter(n => n.pinned);
  const unpinnedNotes = filteredNotes.filter(n => !n.pinned);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TitleBar title="Sticky Notes" onClose={handleTitleBarClose} />
      <Sidebar
        notes={notes}
        pinnedNotes={pinnedNotes}
        unpinnedNotes={unpinnedNotes}
        selectedNote={selectedNote}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectNote={setSelectedNote}
        onOpenNote={handleOpenNote}
        onCreateNote={handleCreateNote}
        onDeleteNote={handleDeleteNote}
        onTogglePin={handleTogglePin}
        onOpenSettings={() => setSettingsOpen(true)}
        debugLog={debugLog}
        onClearDebugLog={handleClearDebugLog}
        debugEnabled={debugEnabled}
      />
      <Settings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onThemeChange={handleThemeChange}
        debugEnabled={debugEnabled}
        onDebugToggle={handleDebugToggle}
      />
      <CloseDialog
        open={closeDialogOpen}
        onMinimize={handleDialogMinimize}
        onQuit={handleDialogQuit}
        onCancel={handleDialogCancel}
        onRememberChange={setPendingCloseRemember}
      />
    </div>
  );
}

export default App;
