export const calculateStreak = (tasks, currentStreak) => {
  const today = new Date().toDateString();
  const todayTasks = tasks.filter(task => task.date === today);
  const completedToday = todayTasks.filter(task => task.completed).length;
  
  if (completedToday >= 3) {
    return currentStreak + 1;
  }
  return 0;
};

export const checkAndResetStreak = (tasks, streak, lastDate) => {
  if (isNewDay(lastDate)) {
    return {
      streak: calculateStreak(tasks, streak),
      lastDate: new Date().toDateString()
    };
  }
  return { streak, lastDate };
};