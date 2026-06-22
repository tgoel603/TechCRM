import { useState, useEffect } from "react";
import AdminLayout from "../../components/AdminLayout/AdminLayout";
import axios from "axios";
import { useAdminAuth } from "../../context/AdminAuthContext";
import "./Dashboard.css";

const StatCard = ({ icon, title, value, change, color }) => (
  <div className={`dash-stat-card dash-stat-${color}`}>
    <div className="dash-stat-icon">{icon}</div>
    <div className="dash-stat-info">
      <p className="dash-stat-title">{title}</p>
      <h3 className="dash-stat-value">{value}</h3>
      <p className="dash-stat-change">{change}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { token } = useAdminAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCases: 0,
    totalLeads: 0,
    totalLawyers: 0,
    totalAppointments: 0,
    pendingInvoices: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/admin/dashboard/stats",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (res.data.success) {
          setStats(res.data.stats);
        }
      } catch (error) {
        console.error("Stats fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [token]);

  const statCards = [
    {
      icon: "👥",
      title: "Total Users",
      value: loading ? "..." : stats.totalUsers,
      change: "Registered Clients",
      color: "blue",
    },
    {
      icon: "⚖️",
      title: "Total Cases",
      value: loading ? "..." : stats.totalCases,
      change: "Active & Closed",
      color: "purple",
    },
    {
      icon: "🎯",
      title: "Total Leads",
      value: loading ? "..." : stats.totalLeads,
      change: "New Inquiries",
      color: "green",
    },
    {
      icon: "👨‍⚖️",
      title: "Lawyers",
      value: loading ? "..." : stats.totalLawyers,
      change: "Team Members",
      color: "orange",
    },
    {
      icon: "📅",
      title: "Appointments",
      value: loading ? "..." : stats.totalAppointments,
      change: "Scheduled",
      color: "teal",
    },
    {
      icon: "💰",
      title: "Pending Invoices",
      value: loading ? "..." : stats.pendingInvoices,
      change: "Awaiting Payment",
      color: "red",
    },
  ];

  return (
    <AdminLayout pageTitle="Dashboard">
      <div className="dashboard">
        {/* Welcome Banner */}
        <div className="dash-welcome">
          <div>
            <h2>Welcome back! 👋</h2>
            <p>Here's what's happening with TechCRM today.</p>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="dash-stats-grid">
          {statCards.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="dash-section">
          <h3 className="dash-section-title">Quick Actions</h3>
          <div className="dash-quick-actions">
            <a href="/admin/leads" className="dash-action-btn dash-action-blue">
              <span>🎯</span> Add New Lead
            </a>
            <a href="/admin/cases" className="dash-action-btn dash-action-purple">
              <span>⚖️</span> Create Case
            </a>
            <a href="/admin/appointments" className="dash-action-btn dash-action-green">
              <span>📅</span> Schedule Appointment
            </a>
            <a href="/admin/billing" className="dash-action-btn dash-action-orange">
              <span>💰</span> Generate Invoice
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dash-section">
          <h3 className="dash-section-title">System Status</h3>
          <div className="dash-status-grid">
            <div className="dash-status-card">
              <span className="dash-status-dot dash-status-green"></span>
              <span>Backend Server</span>
              <span className="dash-status-label">Running</span>
            </div>
            <div className="dash-status-card">
              <span className="dash-status-dot dash-status-green"></span>
              <span>MySQL Database</span>
              <span className="dash-status-label">Connected</span>
            </div>
            <div className="dash-status-card">
              <span className="dash-status-dot dash-status-green"></span>
              <span>Admin Panel</span>
              <span className="dash-status-label">Active</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;