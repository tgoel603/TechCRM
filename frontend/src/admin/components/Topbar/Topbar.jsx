import { useAdminAuth } from "../../context/AdminAuthContext";
import "./Topbar.css";

const Topbar = ({ toggleSidebar, pageTitle }) => {
  const { admin } = useAdminAuth();

  const getCurrentDate = () => {
    return new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <header className="topbar">
      {/* Left Side */}
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <div className="topbar-title-section">
          <h2 className="topbar-title">{pageTitle}</h2>
          <p className="topbar-date">{getCurrentDate()}</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="topbar-right">
        {/* Notification Bell */}
        <button className="topbar-icon-btn">
          <span>🔔</span>
          <span className="topbar-notification-dot"></span>
        </button>

        {/* Admin Info */}
        <div className="topbar-admin">
          <div className="topbar-admin-avatar">
            {admin?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div className="topbar-admin-info">
            <p className="topbar-admin-name">{admin?.name || "Admin"}</p>
            <p className="topbar-admin-role">{admin?.role || "admin"}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;