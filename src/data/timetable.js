// Default tasks for daily schedule (Dashboard view)
export const defaultSchedule = [
  {
    id: '1',
    title: 'Backend Theory',
    time: '09:00 – 10:30',
    category: 'Learning',
    description: 'Study Python/Django/MySQL concepts',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '2',
    title: 'Break',
    time: '10:30 – 11:00',
    category: 'Rest',
    description: 'Short break to recharge',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '3',
    title: 'Python Coding Practice',
    time: '11:00 – 12:30',
    category: 'Coding',
    description: 'Solve coding problems and practice algorithms',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '4',
    title: 'Job Applications',
    time: '12:30 – 13:00',
    category: 'Career',
    description: 'Apply to jobs and update profiles',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '5',
    title: 'Lunch/Rest',
    time: '13:00 – 14:30',
    category: 'Rest',
    description: 'Take a break and have lunch',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '6',
    title: 'React Revision',
    time: '14:30 – 15:30',
    category: 'Coding',
    description: 'Review React concepts and hooks',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '7',
    title: 'Break',
    time: '15:30 – 16:00',
    category: 'Rest',
    description: 'Short break',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '8',
    title: 'Project Work',
    time: '16:00 – 17:30',
    category: 'Project',
    description: 'Work on personal projects',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '9',
    title: 'Aptitude Practice',
    time: '17:30 – 18:30',
    category: 'Learning',
    description: 'Practice aptitude questions',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '10',
    title: 'Interview Practice',
    time: '18:30 – 19:00',
    category: 'Career',
    description: 'Prepare for technical interviews',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '11',
    title: 'Dinner/Relax',
    time: '19:00 – 20:30',
    category: 'Rest',
    description: 'Dinner and relaxation time',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '12',
    title: 'Audiobook',
    time: '20:30 – 21:00',
    category: 'Wellness',
    description: 'Listen to an audiobook',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '13',
    title: 'Meditation',
    time: '21:00 – 21:10',
    category: 'Wellness',
    description: 'Practice mindfulness',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '14',
    title: 'Light Revision',
    time: '21:10 – 21:40',
    category: 'Learning',
    description: 'Quick review of key concepts',
    completed: false,
    date: new Date().toDateString()
  },
  {
    id: '15',
    title: 'Sleep',
    time: '22:30',
    category: 'Rest',
    description: 'Time to sleep',
    completed: false,
    date: new Date().toDateString()
  }
];

// Default tasks for Tracker page - EXACTLY as you specified in 24hr format
export const defaultTrackerTasks = [
  {
    id: 'tracker-1',
    title: 'Backend Theory (Python/Django/MySQL)',
    time: '09:00 – 10:30',
    category: 'Learning',
    description: 'Study Python/Django/MySQL concepts',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-2',
    title: 'Python Coding Practice',
    time: '11:00 – 12:30',
    category: 'Coding',
    description: 'Solve coding problems and practice algorithms',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-3',
    title: 'Job Applications',
    time: '12:30 – 13:00',
    category: 'Career',
    description: 'Apply to jobs and update profiles',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-4',
    title: 'React Revision',
    time: '14:30 – 15:30',
    category: 'Coding',
    description: 'Review React concepts and hooks',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-5',
    title: 'Project Work',
    time: '16:00 – 17:30',
    category: 'Project',
    description: 'Work on personal projects',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-6',
    title: 'Aptitude Practice',
    time: '17:30 – 18:30',
    category: 'Learning',
    description: 'Practice aptitude questions',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-7',
    title: 'Interview Practice',
    time: '18:30 – 19:00',
    category: 'Career',
    description: 'Prepare for technical interviews',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-8',
    title: 'Audiobook',
    time: '20:30 – 21:00',
    category: 'Wellness',
    description: 'Listen to an audiobook',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-9',
    title: 'Meditation',
    time: '21:00 – 21:10',
    category: 'Wellness',
    description: 'Practice mindfulness',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  },
  {
    id: 'tracker-10',
    title: 'Light Revision',
    time: '21:10 – 21:40',
    category: 'Learning',
    description: 'Quick review of key concepts',
    completed: false,
    date: new Date().toDateString(),
    isDefault: true
  }
];

export const categoryColors = {
  Learning: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Coding: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Project: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Career: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Wellness: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  Rest: 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
};

// Sorted order of tasks by time for reference
export const taskOrder = [
  '09:00 – 10:30',  // Backend Theory
  '10:30 – 11:00',  // Break
  '11:00 – 12:30',  // Python Practice
  '12:30 – 13:00',  // Job Applications
  '13:00 – 14:30',  // Lunch/Rest
  '14:30 – 15:30',  // React Revision
  '15:30 – 16:00',  // Break
  '16:00 – 17:30',  // Project Work
  '17:30 – 18:30',  // Aptitude Practice
  '18:30 – 19:00',  // Interview Practice
  '19:00 – 20:30',  // Dinner/Relax
  '20:30 – 21:00',  // Audiobook
  '21:00 – 21:10',  // Meditation
  '21:10 – 21:40',  // Light Revision
  '22:30'           // Sleep
];