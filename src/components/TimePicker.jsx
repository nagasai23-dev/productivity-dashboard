import React, { useState, useRef, useEffect } from 'react';
import { Clock } from 'lucide-react';

const TimePicker = ({ value, onChange, placeholder = "Select time" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const pickerRef = useRef(null);

  // Generate time slots (every 30 minutes)
  const timeSlots = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let minute of [0, 30]) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      timeSlots.push(time);
    }
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTime = (start, end) => {
    const timeString = `${start} – ${end}`;
    onChange(timeString);
    setIsOpen(false);
  };

  const handleSingleTime = (time) => {
    onChange(time);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white cursor-pointer flex items-center gap-2"
      >
        <Clock size={18} className="text-gray-400" />
        <span className={value ? 'text-gray-900 dark:text-white' : 'text-gray-400'}>
          {value || placeholder}
        </span>
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          <div className="p-2">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-2">
              Quick Select
            </div>
            <button
              onClick={() => handleSingleTime('22:30')}
              className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-sm"
            >
              Sleep (22:30)
            </button>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 p-2">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-2">
              Time Ranges
            </div>
            <div className="grid grid-cols-2 gap-1">
              {timeSlots.slice(0, -1).map((start, index) => {
                const end = timeSlots[index + 1];
                return (
                  <button
                    key={start}
                    onClick={() => handleSelectTime(start, end)}
                    className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-sm text-left"
                  >
                    {start} – {end}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimePicker;