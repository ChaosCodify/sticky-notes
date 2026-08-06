import { useState } from 'react';

interface CloseDialogProps {
  open: boolean;
  onMinimize: () => void;
  onQuit: () => void;
  onCancel: () => void;
  onRememberChange: (val: boolean) => void;
}

export function CloseDialog({ open, onMinimize, onQuit, onCancel, onRememberChange }: CloseDialogProps) {
  const [remember, setRemember] = useState(false);

  if (!open) return null;

  const handleRememberChange = (val: boolean) => {
    setRemember(val);
    onRememberChange(val);
  };

  return (
    <div className="settings-overlay" onClick={onCancel}>
      <div className="close-dialog" onClick={(e) => e.stopPropagation()}>
        <p className="close-dialog-text">Close Sticky Notes?</p>
        <p className="close-dialog-hint">Minimize to system tray or quit completely?</p>
        <div className="close-dialog-actions">
          <button className="close-dialog-btn secondary" onClick={onMinimize}>
            Minimize to Tray
          </button>
          <button className="close-dialog-btn primary" onClick={onQuit}>
            Quit
          </button>
        </div>
        <label className="close-dialog-remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => handleRememberChange(e.target.checked)}
          />
          <span>Remember my choice</span>
        </label>
      </div>
    </div>
  );
}
