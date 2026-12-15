export type Theme = 'light' | 'dark';

export const THEME_KEY = 'theme';
const root = document.documentElement;

export function getTheme(): Theme {
  return root.dataset.theme === 'light' ? 'light' : 'dark';
}

export function otherTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}

/** Instantly applies a theme to the live DOM and remembers it. */
export function applyTheme(theme: Theme): void {
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the choice just won't persist */
  }
}
