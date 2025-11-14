import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import ChartContainer from "../../components/ui/ChartContainer.jsx"; // ✅ update this path if needed
import { postTypeData } from "../../data/mockData.js"; // ✅ correct path for your data file

// Register required chart.js elements
ChartJS.register(ArcElement, Tooltip, Legend);

const PostTypeChart = () => {
  const { isDark } = useTheme();

  const chartData = {
    labels: postTypeData.labels,
    datasets: postTypeData.datasets.map((dataset) => ({
      ...dataset,
      borderWidth: 2,
      borderColor: isDark ? "#1F2937" : "#FFFFFF",
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: isDark ? "#F9FAFB" : "#111827",
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: isDark ? "#1F2937" : "#FFFFFF",
        titleColor: isDark ? "#F9FAFB" : "#111827",
        bodyColor: isDark ? "#F9FAFB" : "#111827",
        borderColor: isDark ? "#374151" : "#E5E7EB",
        borderWidth: 1,
        callbacks: {
          label: function (context) {
            const label = context.label || "";
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${percentage}%`;
          },
        },
      },
    },
    cutout: "60%",
  };

  return (
    <ChartContainer
      title="Post Type Distribution"
      subtitle="Breakdown of your content types"
    >
      <div className="h-80">
        <Doughnut data={chartData} options={options} />
      </div>
    </ChartContainer>
  );
};

export default PostTypeChart;
