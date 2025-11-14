import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import ChartContainer from "../../components/ui/ChartContainer.jsx"; // ✅ correct import
import { platformComparisonData } from "../../data/mockData.js"; // ✅ correct data source

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const PlatformComparisonChart = () => {
  const { isDark } = useTheme();

  const chartData = {
    labels: platformComparisonData.labels,
    datasets: platformComparisonData.datasets.map((dataset) => ({
      ...dataset,
      borderColor: isDark ? "#60A5FA" : "#3B82F6",
      backgroundColor: isDark
        ? "rgba(96, 165, 250, 0.8)"
        : "rgba(59, 130, 246, 0.8)",
      borderRadius: 6,
      borderSkipped: false,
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
        callbacks: {
          label: function (context) {
            return `Followers: ${context.parsed.y}K`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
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
            return value + "K";
          },
        },
      },
    },
  };

  return (
    <ChartContainer
      title="Platform Comparison"
      subtitle="Follower count across different social media platforms"
    >
      <div className="h-80">
        <Bar data={chartData} options={options} /> {/* ✅ this was missing */}
      </div>
    </ChartContainer>
  );
};

export default PlatformComparisonChart;
