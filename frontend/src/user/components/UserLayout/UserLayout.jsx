import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Calendar,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  UserRound,
} from "lucide-react";

import Sidebar from "../Sidebar/Sidebar";
import "../../pages/UserDashboard/User.css";
import "./UserLayout.css";

const pageTitles = {
  "/user": "Dashboard",
  "/user/dashboard": "Dashboard",
  "/user/cases": "Cases",
  "/user/appointment": "Appointment",
  "/user/billing": "Billing",
  "/user/clients": "Clients",
  "/user/communications": "Communications",
  "/user/contracts": "Contracts",
  "/user/documents": "Documents",
  "/user/hearings": "Hearings",
  "/user/reports": "Reports",
  "/user/settings": "Settings",
  "/user/tasks": "Tasks",
  "/user/team": "Team",
  "/user/ai": "AI",
  "/user/ai-assistant": "AI Assistant",
  "/user/profile": "My Profile",
  "/user/calendar": "My Calendar",
  "/user/account-settings": "Account Settings",
};

const UserLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = pageTitles[location.pathname] || "User Dashboard";

  const toggleSidebar = () => {
    setSidebarOpen((current) => !current);
  };

  const goToProfilePage = (path) => {
    navigate(path);
    setProfileOpen(false);
  };

  return (
    <div className={`user-layout ${dark ? "user-layout-dark" : ""}`}>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <div className="user-layout-main">
        <header className="user-layout-topbar">
          <div className="user-layout-title">
            <button className="user-menu-button" onClick={toggleSidebar} type="button">
              <Menu size={20} />
            </button>
            <div>
              <p>User Dashboard</p>
              <h1>{pageTitle}</h1>
            </div>
          </div>

          <div className="user-layout-actions">
            <label className="user-layout-search">
              <Search size={17} />
              <input type="search" placeholder="Search cases, clients..." />
            </label>
            <button className="user-icon-button" type="button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <button
              className="user-icon-button"
              type="button"
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setDark((current) => !current)}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <div className="user-profile-menu">
              <button
                className="user-profile-button"
                type="button"
                onClick={() => setProfileOpen((current) => !current)}
                aria-expanded={profileOpen}
              >
                <UserRound size={17} />
                <span>Sarah Johnson</span>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="user-profile-dropdown">
                  <div className="user-profile-summary">
                    <strong>Sarah Johnson</strong>
                    <span>sarah.j@lawfirm.com</span>
                  </div>
                  <button type="button" onClick={() => goToProfilePage("/user/profile")}>
                    <UserRound size={15} />
                    My Profile
                  </button>
                  <button type="button" onClick={() => goToProfilePage("/user/calendar")}>
                    <Calendar size={15} />
                    My Calendar
                  </button>
                  <button type="button" onClick={() => goToProfilePage("/user/account-settings")}>
                    <Settings size={15} />
                    Account Settings
                  </button>
                  <button className="danger" type="button">
                    <LogOut size={15} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="user-layout-content">
          <div className="dashboard-page-animate">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
