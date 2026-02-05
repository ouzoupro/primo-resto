'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { motion } from 'framer-motion';

interface ThemeToggleProps {
  onDarkBackground?: boolean;
}

export function ThemeToggle({ onDarkBackground }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      aria-label={theme === 'light' ? 'Passer en mode sombre' : 'Passer en mode clair'}
      onClick={toggleTheme}
      className={`p-2.5 rounded-xl border transition-colors ${
        onDarkBackground
          ? 'bg-white/20 text-white border-white/30 hover:bg-white/30'
          : 'bg-primo-dark/10 dark:bg-primo-light/20 text-primo-dark dark:text-primo-light border-primo-dark/20 dark:border-primo-light/30 hover:bg-primo-dark/20 dark:hover:bg-primo-light/30'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {theme === 'light' ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </motion.button>
  );
}
