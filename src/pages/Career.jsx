import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Linkedin,
  Globe,
  Code,
  Database,
  Shield,
  FileText,
  ExternalLink
} from 'lucide-react';

const Career = () => {
  const suggestions = [
    {
      title: 'Improve Django API Structure',
      description: 'Implement class-based views, serializers, and proper URL routing',
      icon: Code,
      category: 'Backend',
      priority: 'High'
    },
    {
      title: 'Optimize SQL Queries',
      description: 'Use select_related and prefetch_related to reduce database queries',
      icon: Database,
      category: 'Database',
      priority: 'High'
    },
    {
      title: 'Add API Pagination',
      description: 'Implement pagination for list endpoints to improve performance',
      icon: FileText,
      category: 'API',
      priority: 'Medium'
    },
    {
      title: 'Improve Documentation',
      description: 'Add docstrings and create API documentation using Swagger/ReDoc',
      icon: FileText,
      category: 'Documentation',
      priority: 'Medium'
    },
    {
      title: 'Strengthen Authentication',
      description: 'Implement JWT tokens, refresh tokens, and role-based access',
      icon: Shield,
      category: 'Security',
      priority: 'High'
    }
  ];

  const jobPlatforms = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/jobs', color: 'bg-blue-600' },
    { name: 'Naukri', icon: Briefcase, url: 'https://naukri.com', color: 'bg-red-600' },
    { name: 'Indeed', icon: Globe, url: 'https://indeed.com', color: 'bg-blue-500' },
    { name: 'Wellfound', icon: Briefcase, url: 'https://wellfound.com', color: 'bg-purple-600' },
    { name: 'Internshala', icon: Globe, url: 'https://internshala.com', color: 'bg-green-600' }
  ];

  const priorityColors = {
    High: 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400',
    Medium: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400',
    Low: 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Career Development</h1>
        <p className="text-gray-500 dark:text-gray-400">Level up your professional journey</p>
      </div>

      {/* Project Improvement Suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Project Improvement Suggestions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={suggestion.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                  <suggestion.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {suggestion.title}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[suggestion.priority]}`}>
                      {suggestion.priority}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {suggestion.description}
                  </p>
                  
                  <span className="text-xs text-gray-500 dark:text-gray-500">
                    {suggestion.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Job Platforms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          Quick Access to Job Platforms
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {jobPlatforms.map((platform) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="block"
            >
              <div className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all group">
                <div className={`p-3 ${platform.color} bg-opacity-10 rounded-lg mb-3 group-hover:bg-opacity-20 transition-all`}>
                  <platform.icon className={`w-8 h-8 ${platform.color.replace('bg-', 'text-')}`} />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {platform.name}
                </span>
                <ExternalLink size={14} className="text-gray-400" />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Career Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl p-6 text-white"
      >
        <h3 className="text-lg font-semibold mb-2">Career Tip of the Day</h3>
        <p className="text-white/90">
          "Focus on building a strong portfolio with real-world projects. Quality over quantity matters more in job interviews. Contribute to open source and document your learning journey."
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Career;