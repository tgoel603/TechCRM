import { NavLink, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import "./Sidebar.css";

const menuItems = [
  { path: "/admin/dashboard", icon: "📊", label: "Dashboard" },
  { path: "/admin/users", icon: "👥", label: "Users" },
  { path: "/admin/leads", icon: "🎯", label: "Leads" },
  { path: "/admin/cases", icon: "⚖️", label: "Cases" },
  { path: "/admin/lawyers", icon: "👨‍⚖️", label: "Lawyers" },
  { path: "/admin/appointments", icon: "📅", label: "Appointments" },
  { path: "/admin/documents", icon: "📄", label: "Documents" },
  { path: "/admin/billing", icon: "💰", label: "Billing" },
  { path: "/admin/reports", icon: "📈", label: "Reports" },
  { path: "/admin/settings", icon: "⚙️", label: "Settings" },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { admin, logoutAdmin } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin/login");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={toggleSidebar}></div>
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">⚖️</span>
          <span className="sidebar-logo-text">TechCRM</span>
        </div>

        {/* Admin Info */}
        <div className="sidebar-admin-info">
          <div className="sidebar-admin-avatar">
            {admin?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div className="sidebar-admin-details">
            <p className="sidebar-admin-name">{admin?.name || "Admin"}</p>
            <p className="sidebar-admin-role">{admin?.role || "admin"}</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="sidebar-nav">
          <p className="sidebar-nav-title">Main Menu</p>
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-nav-item ${isActive ? "sidebar-nav-item-active" : ""}`
              }
              onClick={() => {
                if (window.innerWidth < 768) toggleSidebar();
              }}
            >
              <span className="sidebar-nav-icon">{item.icon}</span>
              <span className="sidebar-nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="sidebar-logout">
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;