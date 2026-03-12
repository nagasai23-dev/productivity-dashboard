import React from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const StreakCounter = ({ streak, expanded }) => {
  return (
    <motion.div
      className={`flex items-center ${expanded ? 'justify-start' : 'justify-center'}`}
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative">
        <Flame
          size={expanded ? 28 : 24}
          className="text-orange-500"
          fill={streak > 0 ? 'currentColor' : 'none'}
        />
        {streak > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center"
          >
            {streak}
          </motion.span>
        )}
      </div>
      {expanded && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="ml-3"
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">Current Streak</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {streak} {streak === 1 ? 'day' : 'days'}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StreakCounter;