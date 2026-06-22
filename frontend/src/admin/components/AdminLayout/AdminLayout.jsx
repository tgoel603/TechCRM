import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import Topbar from "../Topbar/Topbar";
import "./AdminLayout.css";

const AdminLayout = ({ children, pageTitle }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="admin-layout">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="admin-layout-main">
        <Topbar toggleSidebar={toggleSidebar} pageTitle={pageTitle} />
        <div className="admin-layout-content">{children || <Outlet />}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
