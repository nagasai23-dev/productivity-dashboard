import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Target, Flame, RefreshCw, Coffee, Moon } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { quotes } from '../data/quotes';
import { defaultSchedule, categoryColors } from '../data/timetable';
import FocusScore from '../components/FocusScore';
import ReflectionBox from '../components/ReflectionBox';

const Dashboard = () => {
  const { 
    streak, 
    getTodayTasks,
    getTodayActualTasks,  // New: gets only actual tasks
    getTodayCompletedActual, // New: gets completed actual tasks
    getTodayTotalActual, // New: gets total actual tasks
    getActualFocusScore, // New: gets focus score based on actual tasks
    NON_TASK_TITLES,
    NON_TASK_CATEGORIES
  } = useTasks();
  
  const [currentQuote, setCurrentQuote] = useState({});
  
  const allTodayTasks = getTodayTasks();
  const actualTasks = getTodayActualTasks();
  const todayCompleted = getTodayCompletedActual();
  const todayTotal = getTodayTotalActual();
  const focusScore = getActualFocusScore();
  
  // Calculate stats for non-tasks (breaks, sleep) for display
  const nonTasks = allTodayTasks.filter(task => 
    NON_TASK_CATEGORIES.includes(task.category) || 
    NON_TASK_TITLES.includes(task.title)
  );

  const [stats] = useState([
    {
      label: 'Learning Tasks',
      value: todayTotal,
      icon: Calendar,
      color: 'bg-blue-500',
      change: `${todayTotal} tasks to complete`
    },
    {
      label: 'Completed',
      value: todayCompleted,
      icon: CheckCircle,
      color: 'bg-green-500',
      change: `${todayTotal > 0 ? Math.round((todayCompleted / todayTotal) * 100) : 0}% of learning tasks`
    },
    {
      label: 'Focus Score',
      value: `${focusScore}%`,
      icon: Target,
      color: 'bg-purple-500',
      change: focusScore > 70 ? 'Great focus!' : focusScore > 40 ? 'Keep going!' : 'Need more focus'
    },
    {
      label: 'Streak Days',
      value: streak,
      icon: Flame,
      color: 'bg-orange-500',
      change: streak > 0 ? `${streak} day${streak > 1 ? 's' : ''} streak!` : 'Start your streak today'
    }
  ]);

  useEffect(() => {
    if (quotes.length > 0) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
    }
  }, []);

  const refreshQuote = () => {
    if (quotes.length > 0) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Stats Cards - Now showing only actual tasks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Today's Schedule - Shows all items but with visual distinction */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Today's Schedule</h2>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-500 dark:text-gray-400">Learning Tasks</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-500 dark:text-gray-400">Breaks/Rest</span>
                </div>
              </div>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {allTodayTasks.length > 0 ? (
                allTodayTasks.map((task, index) => {
                  const isNonTask = NON_TASK_CATEGORIES.includes(task.category) || 
                                   NON_TASK_TITLES.includes(task.title);
                  
                  return (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        isNonTask 
                          ? 'bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700'
                          : task.completed 
                            ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                            : 'bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-900'
                      }`}
                    >
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-24">
                        {task.time || 'Anytime'}
                      </span>
                      <span className={`flex-1 font-medium ${
                        isNonTask 
                          ? 'text-gray-500 dark:text-gray-400'
                          : task.completed 
                            ? 'text-green-600 dark:text-green-400 line-through'
                            : 'text-gray-900 dark:text-white'
                      }`}>
                        {task.title}
                        {isNonTask && (
                          <span className="ml-2 text-xs text-gray-400">
                            ({task.category === 'Rest' ? 'Break/Rest' : 'Schedule'})
                          </span>
                        )}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        isNonTask 
                          ? 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          : categoryColors[task.category]
                      }`}>
                        {task.category}
                      </span>
                      {!isNonTask && task.completed && (
                        <span className="text-xs text-green-600 dark:text-green-400">✓</span>
                      )}
                    </motion.div>
                  );
                })
              ) : (
                <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No tasks scheduled for today
                </p>
              )}
            </div>
            
            {/* Summary stats */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Learning Tasks</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {todayCompleted}/{todayTotal} completed
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Breaks & Rest</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {nonTasks.length} scheduled
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quote Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm opacity-90">Daily Inspiration</p>
              <motion.button
                whileHover={{ rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={refreshQuote}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <RefreshCw size={16} />
              </motion.button>
            </div>
            {currentQuote && (
              <>
                <p className="text-lg font-medium mb-2">"{currentQuote.text}"</p>
                <p className="text-sm opacity-75">— {currentQuote.author}</p>
              </>
            )}
          </motion.div>

          {/* Focus Score Circular - Now based on actual tasks only */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col items-center"
          >
            <FocusScore score={focusScore} size="lg" />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
              Based on your learning tasks<br/>
              (breaks and rest not counted)
            </p>
          </motion.div>
        </div>
      </div>

      {/* Reflection Box */}
      <ReflectionBox />
    </motion.div>
  );
};

export default Dashboard;