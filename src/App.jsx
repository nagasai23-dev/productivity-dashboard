import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TaskProvider } from './context/TaskContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Tracker from './pages/Tracker';
import Career from './pages/Career';
import OngoingTaskNotification from './components/OngoingTaskNotification'; // Add this
import { loadState, saveState } from './utils/storage';

function App() {
  const [isDark, setIsDark] = useState(() => loadState('theme', false));
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveState('theme', isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <TaskProvider>
      <Router>
        <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
          {/* Add notification here - it will show on all pages */}
          <OngoingTaskNotification />
          
          <div className="flex bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
            <Sidebar 
              isDark={isDark} 
              toggleTheme={toggleTheme}
              onExpandChange={setSidebarExpanded}
            />
            
            <main 
              className={`flex-1 transition-all duration-300 ${
                sidebarExpanded ? 'ml-72' : 'ml-24'
              }`}
            >
              <div className="max-w-7xl mx-auto p-6">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/tracker" element={<Tracker />} />
                    <Route path="/career" element={<Career />} />
                  </Routes>
                </AnimatePresence>
              </div>
            </main>
          </div>
        </div>
      </Router>
    </TaskProvider>
  );
}

export default App;