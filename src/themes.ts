export interface Theme {
  id: string;
  name: string;
  colors: string[];
  isDynamic?: boolean;
}

// ── Seasons (pastel) ──
const SPRING = ['#fce4ec', '#f3e5f5', '#e8eaf6', '#e0f7fa', '#e8f5e9', '#fff3e0'];
const SUMMER = ['#fff9c4', '#ffe0b2', '#ffccbc', '#dcedc8', '#b2ebf2', '#f8bbd0'];
const FALL = ['#ffe0b2', '#d7ccc8', '#dcedc8', '#f0e6ef', '#ffccbc', '#c5cae9'];
const WINTER = ['#e3f2fd', '#eceff1', '#e8eaf6', '#e0f2f1', '#fce4ec', '#f5f5f5'];

// ── USA Patriotic Holidays (pastel) ──
const INDEPENDENCE = ['#ffcdd2', '#bbdefb', '#e3f2fd', '#ffe0e0', '#c5cae9', '#ffcdd2']; // Red, white, blue pastel
const MEMORIAL = ['#ffcdd2', '#e3f2fd', '#c5e1a5', '#ffe0e0', '#bbdefb', '#dcedc8']; // Red, blue, olive pastel
const VETERANS = ['#ffcdd2', '#bbdefb', '#d7ccc8', '#e3f2fd', '#ffccbc', '#c5cae9'];
const FLAG = ['#ffcdd2', '#e3f2fd', '#bbdefb', '#ffe0e0', '#c5cae9', '#ffcdd2'];
const PRESIDENTS = ['#e3f2fd', '#d1c4e9', '#bbdefb', '#c5cae9', '#e8eaf6', '#f3e5f5'];
const LABOR = ['#dcedc8', '#ffe0b2', '#ffccbc', '#e8f5e9', '#fff3e0', '#c8e6c9'];
const COLUMBUS = ['#d7ccc8', '#ffccbc', '#ffe0b2', '#e8eaf6', '#c5cae9', '#f0e6ef'];
const ELECTION = ['#e3f2fd', '#ffcdd2', '#c5e1a5', '#bbdefb', '#ffccbc', '#dcedc8'];

// ── Other Holidays (pastel) ──
const VALENTINES = ['#fce4ec', '#f8bbd0', '#f48fb1', '#ffcdd2', '#ffe0ec', '#fce4ec'];
const STPATRICKS = ['#c8e6c9', '#dcedc8', '#e8f5e9', '#c5e1a5', '#d5f5e3', '#b2dfdb'];
const EASTER = ['#e1bee7', '#b3e5fc', '#c8e6c9', '#fff9c4', '#f8bbd0', '#ffccbc'];
const HALLOWEEN = ['#ffe0b2', '#d7ccc8', '#e1bee7', '#c8e6c9', '#ffccbc', '#dcedc8'];
const THANKSGIVING = ['#d7ccc8', '#ffe0b2', '#ffccbc', '#c5cae9', '#e8eaf6', '#f0e6ef'];
const CHRISTMAS = ['#ffcdd2', '#c8e6c9', '#fff9c4', '#ffe0b2', '#bbdefb', '#f8bbd0'];
const NEWYEARS = ['#e3f2fd', '#d1c4e9', '#c5cae9', '#bbdefb', '#f3e5f5', '#e8eaf6'];

// ── Aesthetic Themes (pastel) ──
const PASTEL = ['#fce4ec', '#e8daef', '#d5f5e3', '#fdebd0', '#d4e6f1', '#fcf3cf'];
const PASTEL_BRIGHT = ['#f8bbd0', '#ce93d8', '#90caf9', '#80deea', '#a5d6a7', '#fff59d'];
const OCEAN = ['#b3e5fc', '#b2ebf2', '#80deea', '#81d4fa', '#4fc3f7', '#b2dfdb'];
const SUNSET = ['#ffccbc', '#ffab91', '#ff8a65', '#f8bbd0', '#f48fb1', '#ce93d8'];
const EARTH = ['#d7ccc8', '#bcaaa4', '#a1887f', '#d7ccc8', '#c5cae9', '#e8eaf6'];
const CANDY = ['#f8bbd0', '#ce93d8', '#90caf9', '#80deea', '#a5d6a7', '#fff59d'];
const FOREST = ['#c8e6c9', '#a5d6a7', '#81c784', '#dcedc8', '#c5e1a5', '#b2dfdb'];
const BERRY = ['#f48fb1', '#f06292', '#ec407a', '#ce93d8', '#ba68c8', '#e1bee7'];
const LAVENDER = ['#e8eaf6', '#d1c4e9', '#c5cae9', '#b39ddb', '#e1bee7', '#f3e5f5'];
const PEACH = ['#ffe0b2', '#ffccbc', '#ffab91', '#ff8a65', '#f8bbd0', '#ffcdd2'];
const MINT = ['#e0f2f1', '#b2dfdb', '#80cbc4', '#c8e6c9', '#a5d6a7', '#dcedc8'];
const CORAL = ['#ffcdd2', '#ffab91', '#ff8a65', '#ffccbc', '#f48fb1', '#ff80ab'];

export const THEMES: Theme[] = [
  { id: 'dynamic', name: 'Auto (Seasonal)', colors: [], isDynamic: true },

  // Seasons
  { id: 'spring', name: 'Spring', colors: SPRING },
  { id: 'summer', name: 'Summer', colors: SUMMER },
  { id: 'fall', name: 'Fall', colors: FALL },
  { id: 'winter', name: 'Winter', colors: WINTER },

  // USA Holidays
  { id: 'independence', name: '4th of July', colors: INDEPENDENCE },
  { id: 'memorial', name: 'Memorial Day', colors: MEMORIAL },
  { id: 'veterans', name: 'Veterans Day', colors: VETERANS },
  { id: 'flag', name: 'Flag Day', colors: FLAG },
  { id: 'presidents', name: "Presidents' Day", colors: PRESIDENTS },
  { id: 'labor', name: 'Labor Day', colors: LABOR },
  { id: 'columbus', name: 'Columbus Day', colors: COLUMBUS },
  { id: 'election', name: 'Election Day', colors: ELECTION },

  // Other Holidays
  { id: 'valentines', name: "Valentine's Day", colors: VALENTINES },
  { id: 'stpatricks', name: "St. Patrick's Day", colors: STPATRICKS },
  { id: 'easter', name: 'Easter', colors: EASTER },
  { id: 'halloween', name: 'Halloween', colors: HALLOWEEN },
  { id: 'thanksgiving', name: 'Thanksgiving', colors: THANKSGIVING },
  { id: 'christmas', name: 'Christmas', colors: CHRISTMAS },
  { id: 'newyears', name: "New Year's", colors: NEWYEARS },

  // Aesthetic
  { id: 'pastel', name: 'Pastel', colors: PASTEL },
  { id: 'pastel_bright', name: 'Bright Pastel', colors: PASTEL_BRIGHT },
  { id: 'ocean', name: 'Ocean', colors: OCEAN },
  { id: 'sunset', name: 'Sunset', colors: SUNSET },
  { id: 'earth', name: 'Earth', colors: EARTH },
  { id: 'candy', name: 'Candy', colors: CANDY },
  { id: 'forest', name: 'Forest', colors: FOREST },
  { id: 'berry', name: 'Berry', colors: BERRY },
  { id: 'lavender', name: 'Lavender', colors: LAVENDER },
  { id: 'peach', name: 'Peach', colors: PEACH },
  { id: 'mint', name: 'Mint', colors: MINT },
  { id: 'coral', name: 'Coral', colors: CORAL },
];

// ── Dynamic palette based on date ──
export function getDynamicPalette(): string[] {
  const now = new Date();
  const m = now.getMonth() + 1;
  const d = now.getDate();

  // USA Holidays (check these first as they override seasons)
  if (m === 1 && d >= 1 && d <= 7) return NEWYEARS; // New Year's week
  if (m === 1 && d >= 15 && d <= 21) return PRESIDENTS; // MLK Day area (approx)
  if (m === 2 && d >= 10 && d <= 14) return VALENTINES; // Valentine's
  if (m === 2 && d >= 15 && d <= 22) return PRESIDENTS; // Presidents' Day area
  if (m === 3 && d >= 14 && d <= 18) return STPATRICKS; // St. Patrick's
  if (m === 4 && d >= 1 && d <= 7) return EASTER; // Easter area (approx)
  if (m === 5 && d >= 8 && d <= 14) return LABOR; // Mother's Day area
  if (m === 5 && d >= 22 && d <= 31) return MEMORIAL; // Memorial Day area
  if (m === 6 && d >= 10 && d <= 18) return FLAG; // Flag Day area
  if (m === 7 && d >= 1 && d <= 7) return INDEPENDENCE; // 4th of July!
  if (m === 9 && d >= 1 && d <= 7) return LABOR; // Labor Day area
  if (m === 10 && d >= 8 && d <= 14) return COLUMBUS; // Columbus Day area
  if (m === 11 && d >= 1 && d <= 7) return VETERANS; // Veterans Day
  if (m === 11 && d >= 20 && d <= 30) return THANKSGIVING; // Thanksgiving area
  if (m === 10 && d >= 25 && d <= 31) return HALLOWEEN; // Halloween
  if (m === 12 && d >= 20 && d <= 26) return CHRISTMAS; // Christmas week

  // Seasons fallback
  if (m >= 3 && m <= 5) return SPRING;
  if (m >= 6 && m <= 8) return SUMMER;
  if (m >= 9 && m <= 11) return FALL;
  return WINTER;
}

// ── Theme storage ──
const THEME_KEY = 'sticky-notes-theme';

export function getSavedTheme(): string {
  try { return localStorage.getItem(THEME_KEY) || 'dynamic'; } catch { return 'dynamic'; }
}

export function saveTheme(id: string) {
  try { localStorage.setItem(THEME_KEY, id); } catch {}
}

export function getCurrentPalette(): string[] {
  const id = getSavedTheme();
  const theme = THEMES.find(t => t.id === id);
  if (!theme) return SPRING;
  return theme.isDynamic ? getDynamicPalette() : theme.colors;
}

export function getNoteColor(_noteCount?: number): string {
  const palette = getCurrentPalette();
  if (palette.length === 0) return '#fce4ec';
  return palette[Math.floor(Math.random() * palette.length)];
}

// ── Font settings ──
const FONT_SIZE_KEY = 'sticky-notes-font-size';
const FONT_FAMILY_KEY = 'sticky-notes-font-family';

export const FONT_FAMILIES = [
  { name: 'Segoe UI', value: "'Segoe UI', -apple-system, sans-serif" },
  { name: 'Arial', value: "Arial, Helvetica, sans-serif" },
  { name: 'Verdana', value: "Verdana, Geneva, sans-serif" },
  { name: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
  { name: 'Courier New', value: "'Courier New', Courier, monospace" },
  { name: 'Comic Sans MS', value: "'Comic Sans MS', cursive" },
];

export function getFontSize(): number {
  try { return parseInt(localStorage.getItem(FONT_SIZE_KEY) || '14', 10); } catch { return 14; }
}

export function saveFontSize(size: number) {
  try { localStorage.setItem(FONT_SIZE_KEY, String(size)); } catch {}
}

export function getFontFamily(): string {
  try { return localStorage.getItem(FONT_FAMILY_KEY) || FONT_FAMILIES[0].value; } catch { return FONT_FAMILIES[0].value; }
}

export function saveFontFamily(family: string) {
  try { localStorage.setItem(FONT_FAMILY_KEY, family); } catch {}
}

// ── Debug toggle ──
const DEBUG_KEY = 'sticky-notes-debug';

export function getDebugEnabled(): boolean {
  try { return localStorage.getItem(DEBUG_KEY) === 'true'; } catch { return false; }
}

export function saveDebugEnabled(enabled: boolean) {
  try { localStorage.setItem(DEBUG_KEY, String(enabled)); } catch {}
}

// ── Close behavior ──
const CLOSE_KEY = 'sticky-notes-close-behavior';

export function getCloseBehavior(): 'ask' | 'minimize' | 'quit' {
  try { return (localStorage.getItem(CLOSE_KEY) as 'ask' | 'minimize' | 'quit') || 'ask'; } catch { return 'ask'; }
}

export function saveCloseBehavior(behavior: 'ask' | 'minimize' | 'quit') {
  try { localStorage.setItem(CLOSE_KEY, behavior); } catch {}
}
