/**
 * Utility functions for time manipulation and conflict detection
 */

// Convert time string to minutes for easy comparison
export const timeToMinutes = (timeStr) => {
  // Handle formats: "09:00", "9:00", "22:30"
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

// Parse a time range like "09:00 – 10:30"
export const parseTimeRange = (timeRange) => {
  // Handle single time (like "22:30" for Sleep)
  if (!timeRange.includes('–')) {
    const minutes = timeToMinutes(timeRange.trim());
    return { start: minutes, end: minutes + 30 }; // Assume 30 mins for single time
  }
  
  const [start, end] = timeRange.split('–').map(t => timeToMinutes(t.trim()));
  return { start, end };
};

// Check if two time ranges overlap
export const doTimesOverlap = (range1, range2) => {
  // If either range is invalid, no overlap
  if (!range1 || !range2) return false;
  
  // Check overlap: start1 < end2 && start2 < end1
  return range1.start < range2.end && range2.start < range1.end;
};

// Check if a new task time conflicts with any existing task
export const checkTimeConflict = (newTaskTime, existingTasks, excludeTaskId = null) => {
  if (!newTaskTime) return false;
  
  const newRange = parseTimeRange(newTaskTime);
  const today = new Date().toDateString();
  
  // Filter tasks: today's tasks, exclude current task if editing, and tasks with time
  const tasksToCheck = existingTasks.filter(task => 
    task.date === today && 
    task.id !== excludeTaskId &&
    task.time // Only check tasks that have a time
  );
  
  for (const task of tasksToCheck) {
    const existingRange = parseTimeRange(task.time);
    if (doTimesOverlap(newRange, existingRange)) {
      return {
        conflict: true,
        conflictingTask: task
      };
    }
  }
  
  return { conflict: false };
};

// Check if current time is within a task's time range
export const isTaskOngoing = (taskTime) => {
  if (!taskTime) return false;
  
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  try {
    const taskRange = parseTimeRange(taskTime);
    return currentMinutes >= taskRange.start && currentMinutes <= taskRange.end;
  } catch (error) {
    console.error('Error parsing task time:', error);
    return false;
  }
};

// Get current ongoing task
export const getCurrentOngoingTask = (tasks) => {
  const today = new Date().toDateString();
  const todayTasks = tasks.filter(task => 
    task.date === today && 
    task.time && // Must have a time
    !task.completed // Not completed yet
  );
  
  return todayTasks.find(task => isTaskOngoing(task.time));
};

// Format minutes to time string (for display)
export const formatTimeFromMinutes = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};