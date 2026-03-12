import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { categoryColors } from '../data/timetable';

const TaskCard = ({ task, onToggle, onDelete }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            whileHover={{ scale: 1.02 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all"
        >
            <div className="flex items-start gap-3">
                {/* Checkbox */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onToggle(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 transition-all ${task.completed
                            ? 'bg-primary-500 border-primary-500'
                            : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
                        }`}
                >
                    <AnimatePresence>
                        {task.completed && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="flex items-center justify-center w-full h-full"
                            >
                                <Check size={14} className="text-white" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <h3 className={`font-medium ${task.completed ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'}`}>
                                {task.title}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{task.time}</p>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Category Badge */}
                            <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[task.category]}`}>
                                {task.category}
                            </span>

                            {/* Expand/Collapse Button */}
                            {task.description && (
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                                >
                                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                            )}

                            {/* Delete Button - Appears on hover */}
                            <AnimatePresence>
                                {isHovered && (
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        onClick={() => onDelete(task.id)}
                                        className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </motion.button>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Expandable Description */}
                    <AnimatePresence>
                        {isExpanded && task.description && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-2 text-sm text-gray-600 dark:text-gray-400"
                            >
                                {task.description}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default TaskCard;