/** Colour themes, in the order their dots appear in the switcher. Each id
 *  matches a `:root[data-theme]` block and a `--swatch-*` token in index.css. */
export const THEMES = [
  { id: "raspberry", name: "Raspberry" },
  { id: "blue", name: "Light blue" },
  { id: "purple", name: "Purple" },
  { id: "orange", name: "Orange" },
  { id: "yellow", name: "Yellow" },
  { id: "green", name: "Green" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "raspberry";
export const THEME_STORAGE_KEY = "theme";

/** Anything that is not a known theme falls back to the default. */
export function resolveTheme(value: unknown): ThemeId {
  return THEMES.some((theme) => theme.id === value) ? (value as ThemeId) : DEFAULT_THEME;
}

/** Which dot a pointer at `x` (px from the track's left edge) lands on. */
export function themeIndexAt(x: number, trackWidth: number, inset = 0): number {
  const usable = trackWidth - inset * 2;
  if (usable <= 0) return 0;
  const index = Math.floor(((x - inset) / usable) * THEMES.length);
  return Math.min(THEMES.length - 1, Math.max(0, index));
}

export function currentTheme(): ThemeId {
  return resolveTheme(document.documentElement.dataset.theme);
}

let switchTimer: number | undefined;

/** Recolours the whole site, remembers the choice, and eases the change. */
export function applyTheme(theme: ThemeId) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  window.clearTimeout(switchTimer);
  switchTimer = window.setTimeout(() => root.classList.remove("theme-switching"), 250);

  if (theme === DEFAULT_THEME) delete root.dataset.theme;
  else root.dataset.theme = theme;

  try {
    if (theme === DEFAULT_THEME) localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* Private browsing: the theme still applies for this visit. */
  }
}
