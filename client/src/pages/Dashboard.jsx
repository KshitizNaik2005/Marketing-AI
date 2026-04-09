import { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import StatCard from "../components/StatCard";
import { showSuccess, showError } from "../utils/showToast";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { BarChart3, CalendarDays, FileText, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  Legend as RechartsLegend,
  ResponsiveContainer,
} from "recharts";
import { getAllPosts, deletePost, updatePost } from "../services/postService";
import { getAnalyticsSummary } from "../services/analyticsService";
import { getActivities } from "../services/activityService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [activityLoading, setActivityLoading] = useState(true);
  const [activities, setActivities] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedData, setEditedData] = useState({});

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Engagement",
        data: [12, 19, 15, 25, 22, 30, 28],
        borderColor: "hsl(270, 80%, 65%)",
        backgroundColor: "rgba(168,85,247,0.2)",
        tension: 0.4,
      },
    ],
  };

  const platformData = [
    {
      name: "Instagram",
      value: analytics?.platformStats?.Instagram || 0,
    },
    {
      name: "Facebook",
      value: analytics?.platformStats?.Facebook || 0,
    },
    {
      name: "Twitter",
      value: analytics?.platformStats?.Twitter || 0,
    },
    {
      name: "LinkedIn",
      value: analytics?.platformStats?.LinkedIn || 0,
    },
  ];

  const campaignStatusData = [
    {
      name: "Active",
      value: analytics?.activeCampaigns || 0,
    },
    {
      name: "Completed",
      value: analytics?.completedCampaigns || 0,
    },
    {
      name: "Scheduled",
      value: Math.max(
        0,
        (analytics?.totalCampaigns || 0) -
          (analytics?.activeCampaigns || 0) -
          (analytics?.completedCampaigns || 0)
      ),
    },
  ];

  const statusColors = ["#8b5cf6", "#22c55e", "#f97316"];

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalyticsSummary();
        setAnalytics(data);
      } catch (error) {
        console.error("Failed to load analytics", error);
      } finally {
        setAnalyticsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await getActivities();
        setActivities(data);
      } catch (error) {
        console.error(error);
      } finally {
        setActivityLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const formatTimeAgo = (timestamp) => {
    const now = Date.now();
    const date = new Date(timestamp);
    const diffMs = now - date.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSeconds < 60) {
      return "Just now";
    }
    if (diffMinutes < 60) {
      return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;
    }
    if (diffHours < 24) {
      return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
    }
    if (diffDays === 1) {
      return "Yesterday";
    }
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const truncateCaption = (text) => {
    if (!text) return "";
    return text.length > 80 ? `${text.slice(0, 80)}...` : text;
  };

  const handleDeletePost = async (id) => {
    if (!window.confirm("Delete this post?")) {
      return;
    }

    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post._id !== id));
      showSuccess("Post deleted successfully");
    } catch (error) {
      console.error("Error deleting post:", error);
      showError("Failed to delete post");
    }
  };

  const handleEditPost = (post) => {
    setEditingId(post._id);
    setEditedData({
      caption: post.caption,
      platform: post.platform,
      scheduleDate: post.scheduleDate || "",
    });
  };

  const handleSaveUpdate = async () => {
    if (!editedData.caption || editedData.caption.trim() === "") {
      showError("Caption is required");
      return;
    }

    try {
      const response = await updatePost(editingId, editedData);
      setPosts((prev) =>
        prev.map((post) =>
          post._id === editingId ? response.post : post
        )
      );
      showSuccess("Post updated successfully");
      setEditingId(null);
      setEditedData({});
    } catch (error) {
      console.error("Error updating post:", error);
      showError("Failed to update post");
    }
  };

  return (
    <div className="dashboard-page">

      <h2 className="dashboard-title">
        Dashboard <span className="text-gradient">Overview</span>
      </h2>

      {/* Stats Cards */}
      {analyticsLoading ? (
        <div className="dashboard-stats" style={{ justifyContent: "center" }}>
          <div style={{ color: "var(--text-muted)", fontSize: "1rem" }}>
            Loading analytics...
          </div>
        </div>
      ) : (
        <>
          <div className="dashboard-stats">
            <StatCard
              title="Total Campaigns"
              value={analytics?.totalCampaigns ?? 0}
              icon={<BarChart3 />}
            />
            <StatCard
              title="Total Posts"
              value={analytics?.totalPosts ?? 0}
              icon={<CalendarDays />}
            />
            <StatCard
              title="Active Campaigns"
              value={analytics?.activeCampaigns ?? 0}
              icon={<FileText />}
            />
            <StatCard
              title="Completed Campaigns"
              value={analytics?.completedCampaigns ?? 0}
              icon={<TrendingUp />}
            />
          </div>

          <div className="dashboard-card" style={{ display: "flex", justifyContent: "flex-end", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
            <button
              onClick={() => window.open('/api/export/posts', '_blank')}
              style={{
                background: '#6b46c1',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 18px',
                cursor: 'pointer',
              }}
            >
              Export Posts
            </button>
            <button
              onClick={() => window.open('/api/export/campaigns', '_blank')}
              style={{
                background: '#10b981',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 18px',
                cursor: 'pointer',
              }}
            >
              Export Campaigns
            </button>
          </div>

          <div className="dashboard-card">
            <h3 className="dashboard-card-title">Platform Distribution</h3>
            {analytics === null ? (
              <div className="dashboard-empty-state">
                No analytics data available.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={platformData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                  <XAxis dataKey="name" stroke="#8884d8" />
                  <YAxis />
                  <RechartsTooltip />
                  <RechartsLegend />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="dashboard-card">
            <h3 className="dashboard-card-title">Campaign Status</h3>
            {analytics === null ? (
              <div className="dashboard-empty-state">
                No analytics data available.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={campaignStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    label
                  >
                    {campaignStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={statusColors[index % statusColors.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <RechartsLegend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </>
      )}

      {/* Chart Section */}
      <div className="dashboard-card">
        <h3 className="dashboard-card-title">
          Weekly Engagement Analytics
        </h3>
        <Line data={data} />
      </div>

      {/* Platform Breakdown */}
      <div className="dashboard-card">
        <h3 className="dashboard-card-title">Platform Breakdown</h3>
        <div className="dashboard-stats" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <StatCard
            title="Instagram"
            value={analytics?.platformStats?.Instagram ?? 0}
            icon={<BarChart3 />}
          />
          <StatCard
            title="Facebook"
            value={analytics?.platformStats?.Facebook ?? 0}
            icon={<BarChart3 />}
          />
          <StatCard
            title="Twitter"
            value={analytics?.platformStats?.Twitter ?? 0}
            icon={<BarChart3 />}
          />
          <StatCard
            title="LinkedIn"
            value={analytics?.platformStats?.LinkedIn ?? 0}
            icon={<BarChart3 />}
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-card">
        <h3 className="dashboard-card-title">
          Recent Activity
        </h3>

        <div className="activity-list">
          {activityLoading ? (
            <div className="activity-item">
              <span>Loading activity...</span>
            </div>
          ) : activities.length === 0 ? (
            <div className="activity-item">
              <span>No recent activity.</span>
            </div>
          ) : (
            activities.slice(0, 5).map((activity) => (
              <div key={activity._id || activity.entityId || activity.createdAt} className="activity-item">
                <div>
                  <span>
                    {activity.action || 'Activity'} — {activity.entity || 'Unknown'}
                  </span>
                  <div className="activity-time">
                    {formatTimeAgo(activity.createdAt || new Date())}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;