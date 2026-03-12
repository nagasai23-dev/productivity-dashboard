import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const ReflectionBox = () => {
  const [reflection, setReflection] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const { addReflection } = useTasks();

  const handleSave = () => {
    if (reflection.trim()) {
      addReflection(reflection);
      setReflection('');
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
    >
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Daily Reflection
      </h3>
      
      <textarea
        value={reflection}
        onChange={(e) => setReflection(e.target.value)}
        placeholder="What did you learn today? Any achievements or challenges?"
        className="w-full h-32 p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
        maxLength={500}
      />
      
      <div className="flex items-center justify-between mt-3">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {reflection.length}/500 characters
        </span>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={!reflection.trim()}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={16} />
          <span>Save Reflection</span>
        </motion.button>
      </div>

      {/* Success message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isSaved ? 1 : 0, y: isSaved ? 0 : 10 }}
        className="mt-2 text-sm text-green-600 dark:text-green-400"
      >
        Reflection saved successfully!
      </motion.div>
    </motion.div>
  );
};

export default ReflectionBox;