import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { 
  Search, 
  SortAsc, 
  Plus, 
  AlertCircle,
  RotateCcw,
  Flame,
  Calendar
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import FocusScore from '../components/FocusScore';
import AddTaskModal from '../components/AddTaskModal';
import OngoingTaskNotification from '../components/OngoingTaskNotification';
import { defaultTrackerTasks, categoryColors } from '../data/timetable';
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const Tracker = () => { 
  const { 
    streak,
    trackerTasks,
    toggleTrackerTask,
    deleteTrackerTask,
    addTrackerTask,
    resetTrackerTasks,
    getOngoingTask
  } = useTasks();
  
  const NON_TASK_CATEGORIES = ['Rest'];
  const NON_TASK_TITLES = ['Break', 'Lunch/Rest', 'Dinner/Relax', 'Sleep'];

  const [filter, setFilter] = useState('today');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('time');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Filter tasks based on selected filter
  const filteredTasks = useMemo(() => {
    let filtered = [...trackerTasks];
    
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const weekAgo = new Date(Date.now() - 7 * 86400000).toDateString();
    
    switch (filter) {
      case 'today':
        filtered = filtered.filter(task => task.date === today);
        break;
      case 'yesterday':
        filtered = filtered.filter(task => task.date === yesterday);
        break;
      case 'week':
        filtered = filtered.filter(task => new Date(task.date) >= new Date(weekAgo));
        break;
      default:
        break;
    }
    
    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'time':
          if (a.time && !b.time) return -1;
          if (!a.time && b.time) return 1;
          if (a.time && b.time) {
            const aStart = a.time.split('–')[0].trim();
            const bStart = b.time.split('–')[0].trim();
            return aStart.localeCompare(bStart);
          }
          return a.title.localeCompare(b.title);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'completed':
          return (a.completed === b.completed) ? 0 : a.completed ? 1 : -1;
        default:
          return 0;
      }
    });
    
    return filtered;
  }, [trackerTasks, filter, searchTerm, sortBy]);

  // Category distribution for pie chart
  const categoryData = useMemo(() => {
    const today = new Date().toDateString();
    const todayTasks = trackerTasks.filter(task => task.date === today);
    const categories = {};
    
    todayTasks.forEach(task => {
      categories[task.category] = (categories[task.category] || 0) + 1;
    });
    
    return Object.entries(categories).map(([name, value]) => ({
      name,
      value
    }));
  }, [trackerTasks]);

  // Weekly progress data
  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const data = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const dayTasks = trackerTasks.filter(task => task.date === dateString);
      const completed = dayTasks.filter(task => task.completed).length;
      
      data.push({
        day: days[date.getDay()],
        completed,
        total: dayTasks.length,
        date: dateString
      });
    }
    
    return data;
  }, [trackerTasks]);

  // Handle add new task
  const handleAddTask = (newTask) => {
    try {
      addTrackerTask(newTask);
      setSuccessMessage(`Task "${newTask.title}" added successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setSuccessMessage(error.message);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  // Reset to default tasks
  const handleResetToDefault = () => {
    resetTrackerTasks();
    setShowResetConfirm(false);
    setSuccessMessage('Reset to default tasks!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Calculate today's stats
// Update the todayStats calculation to exclude non-tasks
const todayStats = useMemo(() => {
  const today = new Date().toDateString();
  const todayTasksList = trackerTasks.filter(t => t.date === today);
  
  // Filter out non-tasks (breaks, sleep, etc.)
  const actualTasks = todayTasksList.filter(task => 
    !NON_TASK_CATEGORIES.includes(task.category) && 
    !NON_TASK_TITLES.includes(task.title)
  );
  
  const completed = actualTasks.filter(t => t.completed).length;
  const total = actualTasks.length;
  const focusScore = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  return { completed, total, focusScore };
}, [trackerTasks]);


  // Get yesterday's completion stats
  const yesterdayStats = useMemo(() => {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const yesterdayTasksList = trackerTasks.filter(t => t.date === yesterday);
    const completed = yesterdayTasksList.filter(t => t.completed).length;
    const total = yesterdayTasksList.length;
    
    return { completed, total };
  }, [trackerTasks]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f97316', '#ec4899', '#6b7280'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Ongoing Task Notification */}
      <OngoingTaskNotification />
      
      {/* Success Message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 ${
              successMessage.includes('conflict') ? 'bg-red-500' : 'bg-green-500'
            } text-white`}
          >
            <AlertCircle size={18} />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Streak Info Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-4 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Flame size={28} className="text-yellow-300" />
            <div>
              <h3 className="text-lg font-semibold">Current Streak: {streak} days</h3>
              <p className="text-sm opacity-90">
                {streak === 0 ? 'Start your streak by completing 3 tasks today!' : 
                 streak === 1 ? 'Great start! Keep going!' :
                 streak < 5 ? `${streak} day streak! You're on fire!` :
                 `${streak} day streak! Amazing consistency!`}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Yesterday: {yesterdayStats.completed}/{yesterdayStats.total} tasks</p>
            <p className="text-sm opacity-90">Today: {todayStats.completed}/{todayStats.total} tasks</p>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowResetConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Reset to Default Tasks?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                This will restore all default tasks and remove any custom tasks you've added. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleResetToDefault}
                  className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                >
                  Yes, Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Tracker</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Your daily learning tasks in 24-hour format
          </p>
        </div>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowResetConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            title="Reset to default tasks"
          >
            <RotateCcw size={20} />
            <span className="hidden sm:inline">Reset</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add Task</span>
          </motion.button>
        </div>
      </div>

      {/* Add Task Modal */}
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTaskAdded={handleAddTask}
      />

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Focus Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Today's Focus</h2>
          <div className="flex items-center justify-center">
            <FocusScore score={todayStats.focusScore} size="lg" />
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {todayStats.completed} of {todayStats.total} tasks completed
            </p>
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categories</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPie>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPie>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Weekly Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Weekly Progress</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completed" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Filters and Controls */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-4">
          {/* Filter Buttons */}
          <div className="flex gap-2">
            {['today', 'yesterday', 'week', 'all'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                  filter === f
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <Calendar size={14} />
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tasks..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <SortAsc size={16} className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="time">Sort by Time</option>
              <option value="category">Sort by Category</option>
              <option value="completed">Sort by Completion</option>
            </select>
          </div>
        </div>

        {/* Task Stats */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span>Total: {filteredTasks.length} tasks</span>
          <span>•</span>
          <span>Completed: {filteredTasks.filter(t => t.completed).length}</span>
          <span>•</span>
          <span>Default: {filteredTasks.filter(t => t.isDefault).length}</span>
          <span>•</span>
          <span>Custom: {filteredTasks.filter(t => !t.isDefault).length}</span>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTrackerTask}
                onDelete={deleteTrackerTask}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex flex-col items-center gap-3">
                <Search size={48} className="text-gray-400" />
                <p className="text-gray-500 dark:text-gray-400 text-lg">No tasks found</p>
                {filter === 'yesterday' && (
                  <p className="text-sm text-gray-400">No tasks were scheduled for yesterday</p>
                )}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-primary-500 hover:text-primary-600 font-medium"
                >
                  + Add a new task
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Default Tasks List (Reference) */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">
          📋 Default Daily Tasks (24-Hour Format)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-700 dark:text-blue-300">
          {defaultTrackerTasks.map((task, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="font-mono">{task.time}</span>
              <span>–</span>
              <span>{task.title}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Tracker;