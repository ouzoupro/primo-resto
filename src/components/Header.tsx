'use client';

import { motion } from 'framer-motion';
import { MainButtons } from './MainButtons';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#1a1410]/95 backdrop-blur-md border-b border-primo-dark/10 dark:border-primo-light/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 sm:py-4">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <MainButtons />
        </motion.div>
      </div>
    </header>
  );
}
