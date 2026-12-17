import { useEffect, useState } from 'react';

const STORAGE_KEY = 'color-theme';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    /* localStorage 不可用时退回系统偏好 */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** 明暗主题切换：写 <html>.dark + localStorage，供全站 CSS 变量切换 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <button
      type="button"
      onClick={toggle}
      className="topnav-btn"
      title={theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'}
      aria-label="切换明暗主题"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
