import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ completed, total, expanded }) => {
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    return (
        <div className={`${expanded ? 'block' : 'flex justify-center'}`}>
            {expanded ? (
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">Daily Progress</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                            {completed}/{total} tasks
                        </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                    </div>
                </div>
            ) : (
                <div className="relative w-10 h-10">
                    <svg className="w-10 h-10 transform -rotate-90">
                        <circle
                            cx="20"
                            cy="20"
                            r="16"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            className="text-gray-200 dark:text-gray-700"
                        />
                        <circle
                            cx="20"
                            cy="20"
                            r="16"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={2 * Math.PI * 16 * (1 - percentage / 100)}
                            className="text-primary-500 transition-all duration-500"
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-900 dark:text-white">
                        {Math.round(percentage)}%
                    </span>
                </div>
            )}
        </div>
    );
};

export default ProgressBar;