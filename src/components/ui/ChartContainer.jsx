import React from "react";

const ChartContainer = ({ title, children, className = "", subtitle }) => {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow p-6 mb-6 ${className}`}
    >
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
        )}
      </div>

      <div className="h-80">{children}</div>
    </div>
  );
};

export default ChartContainer;
