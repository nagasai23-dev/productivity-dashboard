import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultSchedule } from '../data/timetable';
import { defaultTrackerTasks } from '../data/timetable'; // Add this import
import { loadState, saveState } from '../utils/storage';
import { isNewDay } from '../utils/dateUtils';
import { checkTimeConflict } from '../utils/timeUtils';

const TaskContext = createContext();
const NON_TASK_CATEGORIES = ['Rest']; // Categories that shouldn't count as tasks
const NON_TASK_TITLES = ['Break', 'Lunch/Rest', 'Dinner/Relax', 'Sleep']; // Specific titles to exclude

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  // Initialize dashboard tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = loadState('dashboardTasks', null);
    const lastDate = loadState('lastDate', null);
    const today = new Date().toDateString();
    
    console.log('Loading dashboard tasks from storage:', savedTasks);
    
    if (savedTasks && savedTasks.length > 0) {
      if (lastDate === today) {
        return savedTasks;
      } else {
        // New day - create fresh dashboard tasks
        console.log('New day detected, creating fresh dashboard tasks');
        return defaultSchedule.map(task => ({
          ...task,
          id: `${Date.now()}-${Math.random()}`,
          date: today,
          completed: false
        }));
      }
    }
    
    // First time - create default dashboard tasks
    return defaultSchedule.map(task => ({
      ...task,
      id: `${Date.now()}-${Math.random()}`,
      date: today,
      completed: false
    }));
  });

  // Initialize tracker tasks from localStorage
  const [trackerTasks, setTrackerTasks] = useState(() => {
    const savedTasks = loadState('trackerTasks', null);
    const today = new Date().toDateString();
    
    console.log('Loading tracker tasks from storage:', savedTasks);
    
    if (savedTasks && savedTasks.length > 0) {
      const hasTodayTasks = savedTasks.some(task => task.date === today);
      if (hasTodayTasks) {
        return savedTasks;
      } else {
        // New day - create fresh tracker tasks
        return defaultTrackerTasks.map(task => ({
          ...task,
          id: `${Date.now()}-${Math.random()}`,
          date: today,
          completed: false,
          isDefault: true
        }));
      }
    }
    
    // First time - create default tracker tasks
    return defaultTrackerTasks.map(task => ({
      ...task,
      id: `${Date.now()}-${Math.random()}`,
      date: today,
      completed: false,
      isDefault: true
    }));
  });

  const [streak, setStreak] = useState(() => {
    const savedStreak = loadState('streak', 0);
    return savedStreak;
  });
  
  const [lastDate, setLastDate] = useState(() => {
    const saved = loadState('lastDate', new Date().toDateString());
    return saved;
  });
  
  const [reflections, setReflections] = useState(() => {
    const saved = loadState('reflections', []);
    return saved;
  });
  
  const [taskHistory, setTaskHistory] = useState(() => {
    const saved = loadState('taskHistory', []);
    return saved;
  });

  // Save to localStorage whenever states change
  useEffect(() => {
    saveState('dashboardTasks', tasks);
  }, [tasks]);

  useEffect(() => {
    saveState('trackerTasks', trackerTasks);
  }, [trackerTasks]);

  useEffect(() => {
    saveState('streak', streak);
  }, [streak]);

  useEffect(() => {
    saveState('lastDate', lastDate);
  }, [lastDate]);

  useEffect(() => {
    saveState('reflections', reflections);
  }, [reflections]);

  useEffect(() => {
    saveState('taskHistory', taskHistory);
  }, [taskHistory]);

  // Helper functions - Define callbacks early to avoid reference errors
  // Get only actual tasks (exclude breaks, meals, sleep)
  const getActualTasks = useCallback((taskList) => {
    return taskList.filter(task => 
      !NON_TASK_CATEGORIES.includes(task.category) && 
      !NON_TASK_TITLES.includes(task.title)
    );
  }, []);

  // Update streak based on actual tasks only
  const updateStreakFromActualTasks = useCallback((taskList) => {
    const today = new Date().toDateString();
    const todayActualTasks = getActualTasks(taskList.filter(t => t.date === today));
    const completedToday = todayActualTasks.filter(t => t.completed).length;
    
    console.log('Updating streak based on actual tasks:', { 
      completedToday, 
      currentStreak: streak,
      tasks: todayActualTasks.map(t => ({ title: t.title, completed: t.completed }))
    });
    
    if (completedToday >= 3) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const yesterdayActualTasks = getActualTasks(taskList.filter(t => t.date === yesterday));
      const completedYesterday = yesterdayActualTasks.filter(t => t.completed).length;
      
      if (completedYesterday >= 3) {
        setStreak(prev => prev + 1);
      } else {
        setStreak(1);
      }
    } else {
      setStreak(0);
    }
  }, [streak, getActualTasks]);

  // Get today's actual tasks (excluding breaks, etc.)
  const getTodayActualTasks = useCallback(() => {
    const today = new Date().toDateString();
    const todayTasks = tasks.filter(task => task.date === today);
    return getActualTasks(todayTasks);
  }, [tasks, getActualTasks]);

  // Get today's completed actual tasks
  const getTodayCompletedActual = useCallback(() => {
    const today = new Date().toDateString();
    const todayTasks = tasks.filter(task => task.date === today && task.completed);
    return getActualTasks(todayTasks).length;
  }, [tasks, getActualTasks]);

  // Get today's total actual tasks
  const getTodayTotalActual = useCallback(() => {
    return getTodayActualTasks().length;
  }, [getTodayActualTasks]);

  // Get focus score based on actual tasks only
  const getActualFocusScore = useCallback(() => {
    const total = getTodayTotalActual();
    const completed = getTodayCompletedActual();
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  }, [getTodayTotalActual, getTodayCompletedActual]);

  // Update dashboard tasks when tracker tasks change (for common tasks)
  useEffect(() => {
    const today = new Date().toDateString();
    const todayTrackerTasks = trackerTasks.filter(t => t.date === today);
    
    setTasks(prevTasks => {
      return prevTasks.map(dashboardTask => {
        const matchingTrackerTask = todayTrackerTasks.find(t => 
          t.title === dashboardTask.title && 
          t.time === dashboardTask.time
        );
        
        if (matchingTrackerTask) {
          return {
            ...dashboardTask,
            completed: matchingTrackerTask.completed
          };
        }
        return dashboardTask;
      });
    });
    
    // Update streak based on actual tasks only
    updateStreakFromActualTasks(trackerTasks);
  }, [trackerTasks, updateStreakFromActualTasks]);

  // Validate time conflict
  const validateTaskTime = (taskTime, excludeTaskId = null) => {
    if (!taskTime) return { valid: true };
    
    const conflict = checkTimeConflict(taskTime, trackerTasks, excludeTaskId);
    if (conflict.conflict) {
      return {
        valid: false,
        message: `Time conflict with "${conflict.conflictingTask.title}" (${conflict.conflictingTask.time})`
      };
    }
    
    return { valid: true };
  };

  // Toggle task in tracker
  const toggleTrackerTask = (taskId) => {
    setTrackerTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Add task to tracker
  const addTrackerTask = (task) => {
    const newTask = {
      ...task,
      id: `${Date.now()}-${Math.random()}`,
      date: new Date().toDateString(),
      completed: false,
      isDefault: false
    };
    
    setTrackerTasks(prev => [...prev, newTask]);
    return newTask;
  };

  // Delete task from tracker
  const deleteTrackerTask = (taskId) => {
    setTrackerTasks(prev => prev.filter(task => task.id !== taskId));
  };

  // Reset tracker to default tasks
  const resetTrackerTasks = () => {
    const today = new Date().toDateString();
    const freshTasks = defaultTrackerTasks.map(task => ({
      ...task,
      id: `${Date.now()}-${Math.random()}`,
      date: today,
      completed: false,
      isDefault: true
    }));
    setTrackerTasks(freshTasks);
  };

  // Add reflection
  const addReflection = (reflection) => {
    const newReflection = {
      id: Date.now(),
      text: reflection,
      date: new Date().toDateString(),
      timestamp: new Date().toISOString()
    };
    
    setReflections(prev => [...prev, newReflection]);
  };

  // Helper functions
  const getTodayTasks = useCallback(() => {
    const today = new Date().toDateString();
    return tasks.filter(task => task.date === today);
  }, [tasks]);

  const getTodayCompleted = useCallback(() => {
    const today = new Date().toDateString();
    return tasks.filter(task => task.date === today && task.completed).length;
  }, [tasks]);

  const getTodayTotal = useCallback(() => {
    const today = new Date().toDateString();
    return tasks.filter(task => task.date === today).length;
  }, [tasks]);

  const getFocusScore = useCallback(() => {
    const total = getTodayTotal();
    const completed = getTodayCompleted();
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  }, [getTodayTotal, getTodayCompleted]);

  // Get ongoing task
  const getOngoingTask = useCallback(() => {
    const today = new Date().toDateString();
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    return trackerTasks.find(task => {
      if (task.date !== today || !task.time || task.completed) return false;
      
      try {
        const [start, end] = task.time.split('–').map(t => {
          const [hours, minutes] = t.trim().split(':').map(Number);
          return hours * 60 + minutes;
        });
        
        return currentMinutes >= start && currentMinutes <= (end || start + 30);
      } catch {
        return false;
      }
    });
  }, [trackerTasks]);

  const value = {
    // Dashboard data
    tasks,
    streak,
    setStreak,
    reflections,
    taskHistory,
    
    // Tracker data and functions
    trackerTasks,
    toggleTrackerTask,
    addTrackerTask,
    deleteTrackerTask,
    resetTrackerTasks,
    validateTaskTime,
    getOngoingTask,
    
    // Shared functions
    addReflection,
    getTodayTasks,
    getTodayCompleted,
    getTodayTotal,
    getFocusScore,

    getTodayActualTasks,
    getTodayCompletedActual,
    getTodayTotalActual,
    getActualFocusScore,
    getActualTasks,
    NON_TASK_CATEGORIES,
    NON_TASK_TITLES
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};