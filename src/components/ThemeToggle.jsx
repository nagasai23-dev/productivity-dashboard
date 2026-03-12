import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ isDark, toggleTheme }) => {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="relative w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-full p-1 transition-colors"
    >
      <motion.div
        className="absolute w-4 h-4 bg-white rounded-full shadow-md"
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      <div className="flex justify-between px-1">
        <Sun size={12} className="text-yellow-500" />
        <Moon size={12} className="text-gray-600 dark:text-gray-300" />
      </div>
    </motion.button>
  );
};

export default ThemeToggle;