import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
import { useRef, useEffect } from 'react';

interface TitleBarProps {
  title?: string;
  onClose?: () => void;
}

export function TitleBar({ title = 'Sticky Notes', onClose }: TitleBarProps) {
  const win = getCurrentWindow();
  const dragRef = useRef({ active: false, startX: 0, startY: 0, winX: 0, winY: 0 });

  const handleMinimize = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try { await win.minimize(); } catch {}
  };

  const handleClose = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClose) {
      onClose();
    }
  };

  const handleMouseDown = async (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('.titlebar-btn')) return;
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

  return (
    <div className="titlebar" onMouseDown={handleMouseDown}>
      <span className="titlebar-title">{title}</span>
      <div className="titlebar-controls">
        <button className="titlebar-btn" onClick={handleMinimize}>−</button>
        <button className="titlebar-btn close" onClick={handleClose}>×</button>
      </div>
    </div>
  );
}
