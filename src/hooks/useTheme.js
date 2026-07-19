import { useEffect, useState } from 'react';

export const useTheme = () => {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('stayrate_theme');
      return saved ? saved === 'dark' : false;
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem('stayrate_theme', isDark ? 'dark' : 'light');
    } catch (e) {}
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((s) => !s) };
};
