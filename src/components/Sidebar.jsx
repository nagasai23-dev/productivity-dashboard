import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  CheckSquare,
  Briefcase,
  LogOut,
  Menu,
  ChevronLeft,
  Flame,
  Sun,
  Moon
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { getGreeting } from '../utils/dateUtils';
import Greeting from './Greeting';
import StreakCounter from './StreakCounter';
import ProgressBar from './ProgressBar';

const Sidebar = ({ isDark, toggleTheme, onExpandChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { streak, getTodayCompleted, getTodayTotal } = useTasks();

  useEffect(() => {
    onExpandChange?.(isExpanded);
  }, [isExpanded, onExpandChange]);

  const navigation = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Task Tracker', icon: CheckSquare, path: '/tracker' },
    { name: 'Career', icon: Briefcase, path: '/career' },
  ];

  return (
    <motion.aside
      className="fixed left-0 top-0 h-full z-20"
      initial={false}
      animate={{ width: isExpanded ? 280 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      onHoverStart={() => setIsExpanded(true)}
      onHoverEnd={() => setIsExpanded(false)}
    >
      <div className="relative h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden">
        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="absolute -right-3 top-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1.5 shadow-md hover:shadow-lg transition-shadow z-30"
        >
          {isExpanded ? (
            <ChevronLeft size={16} className="text-gray-600 dark:text-gray-300" />
          ) : (
            <Menu size={16} className="text-gray-600 dark:text-gray-300" />
          )}
        </button>

        {/* Content */}
        <div className="h-full flex flex-col p-4 overflow-y-auto">
          {/* Logo */}
          <div className="mb-8 flex items-center justify-center">
            {isExpanded ? (
              <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
                Productiv
              </span>
            ) : (
              <span className="text-2xl font-bold text-primary-500">Pd</span>
            )}
          </div>

          {/* Greeting - Only show when expanded */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6"
              >
                <Greeting name="Sai Kumar" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Streak Counter */}
          <div className="mb-4">
            <StreakCounter streak={streak} expanded={isExpanded} />
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <ProgressBar
              completed={getTodayCompleted()}
              total={getTodayTotal()}
              expanded={isExpanded}
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`
                }
              >
                <item.icon size={20} />
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="ml-3 text-sm font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="mt-auto space-y-2 pt-4 border-t border-gray-200 dark:border-gray-800">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center w-full px-3 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="ml-3 text-sm font-medium whitespace-nowrap"
                  >
                    {isDark ? 'Light Mode' : 'Dark Mode'}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Logout Button */}
            <button
              className="flex items-center w-full px-3 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
            >
              <LogOut size={20} />
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="ml-3 text-sm font-medium whitespace-nowrap"
                  >
                    Logout
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;