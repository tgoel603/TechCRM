import { Navigate, Outlet } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

const AdminRoutes = () => {
  const { admin, token, loading } = useAdminAuth();

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
          color: "#4f46e5",
        }}
      >
        Loading...
      </div>
    );
  }

  // Admin logged in nahi hai toh login page pe bhejo
  return admin && token ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default AdminRoutes;