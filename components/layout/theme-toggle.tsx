'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" aria-label="Toggle light or dark appearance" className="icon-button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      <Moon className="theme-moon" aria-hidden="true" size={18} />
      <Sun className="theme-sun" aria-hidden="true" size={18} />
    </button>
  );
}
