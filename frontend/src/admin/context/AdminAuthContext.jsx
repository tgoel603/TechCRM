import { createContext, useContext, useState, useEffect } from "react";

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Page refresh pe localStorage se data lo
  useEffect(() => {
    const storedAdmin = localStorage.getItem("adminData");
    const storedToken = localStorage.getItem("adminToken");

    if (storedAdmin && storedToken) {
      setAdmin(JSON.parse(storedAdmin));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  // Login
  const loginAdmin = (adminData, adminToken) => {
    setAdmin(adminData);
    setToken(adminToken);
    localStorage.setItem("adminData", JSON.stringify(adminData));
    localStorage.setItem("adminToken", adminToken);
  };

  // Logout
  const logoutAdmin = () => {
    setAdmin(null);
    setToken(null);
    localStorage.removeItem("adminData");
    localStorage.removeItem("adminToken");
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, token, loading, loginAdmin, logoutAdmin }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  return useContext(AdminAuthContext);
};

export default AdminAuthContext;