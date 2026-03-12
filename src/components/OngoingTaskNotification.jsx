import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Clock, X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const OngoingTaskNotification = () => {
  const { getOngoingTask, tasks } = useTasks();
  const [ongoingTask, setOngoingTask] = useState(null);
  const [isVisible, setIsVisible] = useState(true);
  const [dismissedTasks, setDismissedTasks] = useState([]);

  // Check for ongoing tasks every minute
  useEffect(() => {
    const checkOngoingTask = () => {
      const task = getOngoingTask();
      
      // Only show if task exists, not completed, and not dismissed
      if (task && !task.completed && !dismissedTasks.includes(task.id)) {
        setOngoingTask(task);
        setIsVisible(true);
      } else {
        setOngoingTask(null);
      }
    };

    // Check immediately
    checkOngoingTask();

    // Check every minute
    const interval = setInterval(checkOngoingTask, 60000);

    return () => clearInterval(interval);
  }, [getOngoingTask, tasks, dismissedTasks]);

  // Re-check when tasks change
  useEffect(() => {
    const task = getOngoingTask();
    if (task && !task.completed && !dismissedTasks.includes(task.id)) {
      setOngoingTask(task);
      setIsVisible(true);
    } else {
      setOngoingTask(null);
    }
  }, [tasks, getOngoingTask, dismissedTasks]);

  const handleDismiss = () => {
    if (ongoingTask) {
      setDismissedTasks(prev => [...prev, ongoingTask.id]);
      setIsVisible(false);
    }
  };

  const handleComplete = () => {
    // You can implement task completion from here
    // This would call the toggleTask function
    handleDismiss();
  };

  if (!ongoingTask || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50, x: '-50%' }}
        animate={{ opacity: 1, y: 0, x: '-50%' }}
        exit={{ opacity: 0, y: -50, x: '-50%' }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md"
      >
        <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl shadow-xl p-4 text-white">
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Bell size={18} className="animate-pulse" />
              <span className="font-semibold">Ongoing Task</span>
            </div>
            <button
              onClick={handleDismiss}
              className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Task Info */}
          <div className="mb-3">
            <h3 className="text-lg font-bold mb-1">{ongoingTask.title}</h3>
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Clock size={14} />
              <span>{ongoingTask.time}</span>
            </div>
          </div>

          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-block px-2 py-1 bg-white/20 rounded-lg text-xs">
              {ongoingTask.category}
            </span>
          </div>

          {/* Description if exists */}
          {ongoingTask.description && (
            <p className="text-sm opacity-90 mb-3">{ongoingTask.description}</p>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleComplete}
              className="flex-1 px-3 py-2 bg-white text-primary-600 rounded-lg hover:bg-opacity-90 transition-colors text-sm font-medium"
            >
              Mark Complete
            </button>
            <button
              onClick={handleDismiss}
              className="flex-1 px-3 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors text-sm font-medium"
            >
              Remind Later
            </button>
          </div>

          {/* Progress indicator */}
          <div className="mt-3 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 60, ease: 'linear' }}
              className="h-full bg-white"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OngoingTaskNotification;