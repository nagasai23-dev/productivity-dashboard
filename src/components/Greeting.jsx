import React from 'react';
import { motion } from 'framer-motion';
import { getGreeting } from '../utils/dateUtils';

const Greeting = ({ name }) => {
  const greeting = getGreeting();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-gray-900 dark:text-white"
    >
      <p className="text-sm text-gray-500 dark:text-gray-400">{greeting}</p>
      <p className="text-lg font-semibold">{name}</p>
    </motion.div>
  );
};

export default Greeting;