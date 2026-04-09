import "../styles/Analytics.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";
import { TrendingUp, Eye, Heart, Users } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function Analytics() {
  const engagementData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Engagement",
        data: [120, 190, 150, 250, 220, 300, 280],
        borderColor: "hsl(270, 80%, 65%)",
        backgroundColor: "rgba(168,85,247,0.2)",
        tension: 0.4,
      },
    ],
  };

  const platformData = {
    labels: ["Instagram", "Facebook", "Twitter", "LinkedIn"],
    datasets: [
      {
        label: "Performance",
        data: [65, 59, 80, 45],
        backgroundColor: [
          "rgba(168,85,247,0.6)",
          "rgba(59,130,246,0.6)",
          "rgba(236,72,153,0.6)",
          "rgba(34,197,94,0.6)",
        ],
      },
    ],
  };

  return (
    <div className="analytics-page">

      <h2 className="analytics-title">
        Analytics & <span className="text-gradient">Insights</span>
      </h2>

      {/* KPI Cards */}
      <div className="analytics-stats">
        <div className="analytics-card">
          <TrendingUp />
          <h3>Engagement Rate</h3>
          <p>82%</p>
        </div>

        <div className="analytics-card">
          <Eye />
          <h3>Total Reach</h3>
          <p>24.5K</p>
        </div>

        <div className="analytics-card">
          <Heart />
          <h3>Total Likes</h3>
          <p>8.2K</p>
        </div>

        <div className="analytics-card">
          <Users />
          <h3>New Followers</h3>
          <p>1.3K</p>
        </div>
      </div>

      {/* Charts */}
      <div className="analytics-grid">

        <div className="analytics-chart-card">
          <h3>Weekly Engagement</h3>
          <Line data={engagementData} />
        </div>

        <div className="analytics-chart-card">
          <h3>Platform Performance</h3>
          <Bar data={platformData} />
        </div>

      </div>
    </div>
  );
}

export default Analytics;