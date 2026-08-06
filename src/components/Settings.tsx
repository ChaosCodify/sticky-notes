import { useState, useEffect, useMemo } from 'react';
import { invoke } from '@tauri-apps/api/core';
import {
  THEMES, getSavedTheme, saveTheme, getDynamicPalette,
  FONT_FAMILIES, getFontSize, saveFontSize, getFontFamily, saveFontFamily,
} from '../themes';

interface SettingsProps {
  open: boolean;
  onClose: () => void;
  onThemeChange: () => void;
  debugEnabled: boolean;
  onDebugToggle: (enabled: boolean) => void;
}

type Tab = 'theme' | 'font' | 'general' | 'about';

const DEFAULT_SIZE = 14;
const DEFAULT_FAMILY = FONT_FAMILIES[0].value;

// Common system fonts to always show
const SYSTEM_FONTS = [
  'Arial', 'Calibri', 'Cambria', 'Candara', 'Comic Sans MS', 'Consolas',
  'Constantia', 'Corbel', 'Courier New', 'Georgia', 'Lucida Console',
  'Segoe UI', 'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Verdana',
];

export function Settings({ open, onClose, onThemeChange, debugEnabled, onDebugToggle }: SettingsProps) {
  const [tab, setTab] = useState<Tab>('theme');
  const [fontSize, setFontSize] = useState(getFontSize());
  const [fontFamily, setFontFamily] = useState(getFontFamily());
  const [autoStart, setAutoStart] = useState(false);
  const [autoStartLoading, setAutoStartLoading] = useState(false);

  // Detect installed fonts
  const [systemFonts, setSystemFonts] = useState<string[]>([]);
  useEffect(() => {
    if (!open) return;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const testString = 'mmmmmmmmmmlli';
    const testSize = '72px';

    // Get baseline width with a known font
    ctx.font = `${testSize} monospace`;
    const baselineWidth = ctx.measureText(testString).width;

    const detected: string[] = [];
    const allFonts = [...SYSTEM_FONTS];

    // Also check document.fonts if available
    if (document.fonts) {
      document.fonts.forEach((f) => {
        if (f.family && !allFonts.includes(f.family)) {
          allFonts.push(f.family);
        }
      });
    }

    for (const font of allFonts) {
      ctx.font = `${testSize} "${font}", monospace`;
      const w = ctx.measureText(testString).width;
      if (w !== baselineWidth) {
        detected.push(font);
      }
    }

    // Always include our curated list
    const combined = new Set([...FONT_FAMILIES.map(f => f.name), ...detected]);
    setSystemFonts(Array.from(combined).sort());
  }, [open]);

  useEffect(() => {
    if (open) {
      invoke<boolean>('get_autostart_enabled').then(setAutoStart).catch(() => {});
    }
  }, [open]);

  const fontList = useMemo(() => {
    const map = new Map<string, string>();
    // Start with curated fonts
    FONT_FAMILIES.forEach(f => map.set(f.name, f.value));
    // Add detected system fonts
    systemFonts.forEach(name => {
      if (!map.has(name)) {
        map.set(name, `'${name}', sans-serif`);
      }
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [systemFonts]);

  if (!open) return null;

  const current = getSavedTheme();

  const handleSelectTheme = (id: string) => {
    saveTheme(id);
    onThemeChange();
    onClose();
  };

  const handleFontSize = (size: number) => {
    setFontSize(size);
    saveFontSize(size);
  };

  const handleFontFamily = (family: string) => {
    setFontFamily(family);
    saveFontFamily(family);
  };

  const handleResetFont = () => {
    setFontSize(DEFAULT_SIZE);
    setFontFamily(DEFAULT_FAMILY);
    saveFontSize(DEFAULT_SIZE);
    saveFontFamily(DEFAULT_FAMILY);
  };

  const handleAutoStart = async () => {
    setAutoStartLoading(true);
    try {
      const newVal = !autoStart;
      await invoke('set_autostart_enabled', { enabled: newVal });
      setAutoStart(newVal);
    } catch (e) {
      console.error('Failed to toggle autostart:', e);
    }
    setAutoStartLoading(false);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'theme', label: 'Theme' },
    { id: 'font', label: 'Font' },
    { id: 'general', label: 'General' },
    { id: 'about', label: 'About' },
  ];

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Settings</h2>
          <button className="settings-close" onClick={onClose}>×</button>
        </div>

        <div className="settings-tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`settings-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="settings-body">
          {tab === 'theme' && (
            <>
              <p className="settings-hint">Auto (Seasonal) changes colors by date.</p>
              <div className="settings-themes">
                {THEMES.map((theme) => {
                  const colors = theme.isDynamic ? getDynamicPalette() : theme.colors;
                  return (
                    <button
                      key={theme.id}
                      className={`settings-theme-btn ${current === theme.id ? 'active' : ''}`}
                      onClick={() => handleSelectTheme(theme.id)}
                    >
                      <div className="settings-theme-preview">
                        {colors.slice(0, 4).map((c, i) => (
                          <div key={i} className="settings-theme-dot" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                      <span className="settings-theme-name">{theme.name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {tab === 'font' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <label className="settings-label" style={{ margin: 0 }}>Size</label>
                <button className="settings-reset-btn" onClick={handleResetFont}>Default</button>
              </div>
              <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', marginBottom: 12 }}>
                {[10, 12, 14, 16, 18, 20, 24].map((s) => (
                  <button
                    key={s}
                    className={`settings-theme-btn ${fontSize === s ? 'active' : ''}`}
                    style={{ padding: '4px 8px', minWidth: 0, flex: 'none' }}
                    onClick={() => handleFontSize(s)}
                  >
                    <span className="settings-theme-name">{s}</span>
                  </button>
                ))}
              </div>

              <label className="settings-label">Family</label>
              <div className="settings-font-list">
                {fontList.map((f) => (
                  <button
                    key={f.value}
                    className={`settings-font-btn ${fontFamily === f.value ? 'active' : ''}`}
                    onClick={() => handleFontFamily(f.value)}
                  >
                    <span style={{ fontFamily: f.value }}>{f.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {tab === 'general' && (
            <>
              <label className="settings-label">Startup</label>
              <button
                className="settings-toggle-row"
                onClick={handleAutoStart}
                disabled={autoStartLoading}
                style={{ marginTop: 4 }}
              >
                <span>Start with Windows</span>
                <div className={`settings-toggle ${autoStart ? 'on' : ''}`}>
                  <div className="settings-toggle-knob" />
                </div>
              </button>

              <label className="settings-label" style={{ marginTop: 14 }}>Debug</label>
              <button
                className="settings-toggle-row"
                onClick={() => onDebugToggle(!debugEnabled)}
                style={{ marginTop: 4 }}
              >
                <span>Show Debug Log</span>
                <div className={`settings-toggle ${debugEnabled ? 'on' : ''}`}>
                  <div className="settings-toggle-knob" />
                </div>
              </button>
              <p className="settings-hint" style={{ marginTop: 4 }}>
                Debug panel at the bottom of the sidebar.
              </p>
            </>
          )}

          {tab === 'about' && (
            <div className="settings-about">
              <div className="settings-about-icon">
                <svg viewBox="0 0 24 24" fill="none" width="36" height="36">
                  <rect x="3" y="3" width="18" height="18" rx="2" fill="#48D1DC" />
                  <path d="M17 3l4 4h-4z" fill="#34B3BE" />
                </svg>
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 600, color: '#e8e8e8', margin: '4px 0 2px' }}>Sticky Notes</h3>
              <p className="settings-hint" style={{ marginBottom: 6 }}>v1.0.0</p>
              <p className="settings-hint" style={{ textAlign: 'center', lineHeight: 1.4 }}>
                No telemetry. No AI. Just stickies.
              </p>
              <p className="settings-hint" style={{ marginTop: 6, opacity: 0.4 }}>
                Built with Tauri + React
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
