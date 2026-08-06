export interface Note {
  id: string;
  content: string;
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  pinned: boolean;
  always_on_top: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateNoteRequest {
  content?: string;
  color?: string;
  x?: number;
  y?: number;
}

export interface UpdateNoteRequest {
  id: string;
  content?: string;
  color?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  pinned?: boolean;
  always_on_top?: boolean;
}

export const DEFAULT_COLORS = [
  { name: 'Lemon', value: '#fff9b1' },
  { name: 'Blue', value: '#28a8ea' },
  { name: 'Green', value: '#2ecc71' },
  { name: 'Pink', value: '#e91e63' },
  { name: 'Purple', value: '#9b59b6' },
  { name: 'Orange', value: '#e67e22' },
  { name: 'Gray', value: '#95a5a6' },
  { name: 'Coral', value: '#ff6b6b' },
];

export const THEMES = {
  default: DEFAULT_COLORS,
  halloween: [
    { name: 'Orange', value: '#ff6600' },
    { name: 'Purple', value: '#6b2d8b' },
    { name: 'Black', value: '#2c2c2c' },
    { name: 'Dark Green', value: '#1a472a' },
    { name: 'Blood Red', value: '#8b0000' },
    { name: 'Pumpkin', value: '#ff7518' },
  ],
  christmas: [
    { name: 'Red', value: '#c0392b' },
    { name: 'Green', value: '#27ae60' },
    { name: 'Gold', value: '#f39c12' },
    { name: 'White', value: '#ecf0f1' },
    { name: 'Cranberry', value: '#dc143c' },
    { name: 'Forest', value: '#0b6623' },
  ],
  winter: [
    { name: 'Ice Blue', value: '#d6eaf8' },
    { name: 'Snow', value: '#fdfefe' },
    { name: 'Frost', value: '#aed6f1' },
    { name: 'Steel', value: '#5d6d7e' },
    { name: 'Midnight', value: '#1c2833' },
    { name: 'Aurora', value: '#48c9b0' },
  ],
  pastel: [
    { name: 'Rose', value: '#fce4ec' },
    { name: 'Lavender', value: '#e8daef' },
    { name: 'Mint', value: '#d5f5e3' },
    { name: 'Peach', value: '#fdebd0' },
    { name: 'Sky', value: '#d4e6f1' },
    { name: 'Lemon', value: '#fcf3cf' },
  ],
};

export type ThemeName = keyof typeof THEMES;
