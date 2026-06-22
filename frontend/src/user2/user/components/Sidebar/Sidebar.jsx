import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Bot,
  Briefcase,
  Calendar,
  CheckSquare,
  CreditCard,
  FileText,
  FolderLock,
  Gavel,
  MessageSquare,
  Settings,
  TrendingUp,
  Users,
  Users2,
  X,
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  { path: "/user/dashboard", label: "Dashboard", icon: BarChart3 },
  { path: "/user/clients", label: "Clients", icon: Users },
  { path: "/user/cases", label: "Cases", icon: Briefcase },
  { path: "/user/hearings", label: "Hearings", icon: Gavel },
  { path: "/user/appointment", label: "Appointment", icon: Calendar },
  { path: "/user/documents", label: "Documents", icon: FileText },
  { path: "/user/ai-assistant", label: "AI Assistant", icon: Bot },
  { path: "/user/tasks", label: "Tasks", icon: CheckSquare },
  { path: "/user/communications", label: "Communications", icon: MessageSquare },
  { path: "/user/contracts", label: "Contracts", icon: FolderLock },
  { path: "/user/billing", label: "Billing", icon: CreditCard },
  { path: "/user/reports", label: "Reports", icon: TrendingUp },
  { path: "/user/team", label: "Team", icon: Users2 },
  { path: "/user/settings", label: "Settings", icon: Settings },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <>
      {isOpen && <div className="user-sidebar-overlay" onClick={toggleSidebar} />}

      <aside className={`user-sidebar ${isOpen ? "user-sidebar-open" : ""}`}>
        <div className="user-sidebar-header">
          <div className="user-sidebar-brand">
            <div className="user-sidebar-logo">TC</div>
            <div>
              <h2>TechCRM</h2>
              <p>User Workspace</p>
            </div>
          </div>

          <button className="user-sidebar-close" onClick={toggleSidebar} type="button">
            <X size={18} />
          </button>
        </div>

        <nav className="user-sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `user-sidebar-link ${isActive ? "user-sidebar-link-active" : ""}`
                }
                onClick={() => {
                  if (window.innerWidth < 1024) toggleSidebar();
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
