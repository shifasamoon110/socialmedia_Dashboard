import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import { notifications } from '../../data/mockData.js';
import {
  HiCheck,
  HiTrash,
  HiInformationCircle,
  HiCheckCircle,
  HiExclamationCircle,
  HiXCircle,
} from 'react-icons/hi';
import toast from 'react-hot-toast';

const Notifications = () => {
  const { isDark } = useTheme();
  const [notificationList, setNotificationList] = useState(notifications);
  const [filter, setFilter] = useState('all');

  // ✅ Choose icon based on notification type
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <HiCheckCircle className="text-green-500 w-6 h-6" />;
      case 'warning':
        return <HiExclamationCircle className="text-yellow-500 w-6 h-6" />;
      case 'error':
        return <HiXCircle className="text-red-500 w-6 h-6" />;
      default:
        return <HiInformationCircle className="text-blue-500 w-6 h-6" />;
    }
  };

  // ✅ Background color by type
  const getNotificationBgColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800';
      case 'error':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800';
      default:
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
    }
  };

  // ✅ Mark one as read
  const markAsRead = (id) => {
    setNotificationList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast.success('Notification marked as read');
  };

  // ✅ Mark all as read
  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  // ✅ Delete one
  const deleteNotification = (id) => {
    setNotificationList((prev) => prev.filter((n) => n.id !== id));
    toast.success('Notification deleted');
  };

  const filteredNotifications = notificationList.filter((n) =>
    filter === 'unread' ? !n.read : true
  );

  const unreadCount = notificationList.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-3"
      >
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Notifications
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Stay updated with your social media activity and important alerts.
          </p>
        </div>

        {unreadCount > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {unreadCount} unread notifications
            </span>
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <HiCheck className="w-4 h-4 mr-1 inline" /> Mark All Read
            </Button>
          </div>
        )}
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex gap-2"
      >
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'all'
              ? 'bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          All ({notificationList.length})
        </button>

        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'unread'
              ? 'bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </motion.div>

      {/* Notifications List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="space-y-4"
      >
        {filteredNotifications.length === 0 ? (
          <Card className="text-center py-8">
            <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100">
              No notifications
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {filter === 'unread'
                ? 'You have no unread notifications.'
                : "You don't have any notifications yet."}
            </p>
          </Card>
        ) : (
          filteredNotifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card
                className={`flex items-start justify-between p-4 border-l-4 ${getNotificationBgColor(
                  notification.type
                )} ${
                  !notification.read
                    ? 'ring-2 ring-primary-100 dark:ring-primary-900'
                    : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  {getNotificationIcon(notification.type)}

                  <div>
                    <h4
                      className={`text-sm font-medium ${
                        !notification.read
                          ? 'text-gray-900 dark:text-gray-100'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {notification.title}
                    </h4>
                    <p
                      className={`text-sm mt-1 ${
                        !notification.read
                          ? 'text-gray-800 dark:text-gray-200'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {notification.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                      title="Mark as read"
                    >
                      <HiCheck className="w-5 h-5 text-green-500" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="p-1 rounded-full hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                    title="Delete notification"
                  >
                    <HiTrash className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
};

export default Notifications;
