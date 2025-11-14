import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import ChartContainer from "../../components/ui/ChartContainer.jsx"; // ✅ correct path
import { engagementData } from "../../data/mockData.js"; // ✅ use your mockData.js file

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const EngagementChart = () => {
  const { isDark } = useTheme();

  const chartData = {
    labels: engagementData.labels,
    datasets: engagementData.datasets.map((dataset) => ({
      ...dataset,
      borderColor: isDark ? "#60A5FA" : "#3B82F6",
      backgroundColor: isDark
        ? "rgba(96, 165, 250, 0.1)"
        : "rgba(59, 130, 246, 0.1)",
      fill: true,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
        titleColor: isDark ? "#F9FAFB" : "#111827",
        bodyColor: isDark ? "#F9FAFB" : "#111827",
        borderColor: isDark ? "#374151" : "#E5E7EB",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          color: isDark ? "#374151" : "#F3F4F6",
        },
        ticks: {
          color: isDark ? "#9CA3AF" : "#6B7280",
        },
      },
      y: {
        grid: {
          color: isDark ? "#374151" : "#F3F4F6",
        },
        ticks: {
          color: isDark ? "#9CA3AF" : "#6B7280",
          callback: function (value) {
            return value + "%";
          },
        },
      },
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
        backgroundColor: isDark ? "#60A5FA" : "#3B82F6",
        borderColor: "#FFFFFF",
        borderWidth: 2,
      },
      line: {
        tension: 0.4,
      },
    },
  };

  return (
    <ChartContainer
      title="Engagement Rate Over Time"
      subtitle="Monthly engagement rate trends"
    >
      <div className="h-80">
        <Line data={chartData} options={options} />
      </div>
    </ChartContainer>
  );
};

export default EngagementChart;
