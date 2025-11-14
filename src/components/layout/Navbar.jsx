import React from 'react';
import { HiMenu, HiBell, HiSearch } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContextAPI.jsx';

const Navbar = ({ onMenuToggle }) => {
  const { user } = useAuth();

  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white dark:bg-dark-800 shadow-md">
      {/* Left side */}
      <div className="flex items-center space-x-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
        >
          <HiMenu className="w-6 h-6 text-gray-700 dark:text-gray-200" />
        </button>

        {/* Search bar */}
        <div className="relative hidden md:block">
          <HiSearch className="absolute left-3 top-2.5 text-gray-500 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
        >
          <HiBell className="w-6 h-6 text-gray-700 dark:text-gray-200" />
          {/* Notification badge */}
          <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-xs font-semibold text-white bg-red-500 rounded-full">
            3
          </span>
        </motion.button>

        {/* User Profile */}
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {user?.displayName || 'User'}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user?.email || 'No email'}
            </p>
          </div>
          <div className="w-10 h-10 flex items-center justify-center bg-primary-600 text-white font-bold rounded-full">
            {user?.displayName?.charAt(0).toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
