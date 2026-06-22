import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// Public Pages
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Services from "./pages/Services/Services";
import Resources from "./pages/Resources/Resources";
import Pricing from "./pages/Pricing/Pricing";
import ContactUs from "./pages/ContactUs/ContactUs";

// ================= ADMIN =================
import AdminLayout from "./admin/components/AdminLayout/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin/AdminLogin";
import Dashboard from "./admin/pages/Dashboard/Dashboard";
import Cases from "./admin/pages/Cases/Cases";
import Appointments from "./admin/pages/Appointments/Appointments";
import Billing from "./admin/pages/Billing/Billing";

// ================= USER =================
import UserDashboard from "./pages/Home/UserDashboard/User";

function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "85vh",
          width: "100%",
          position: "relative",
        }}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="cases" element={<Cases />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="billing" element={<Billing />} />
        </Route>

        {/* ================= USER DASHBOARD ================= */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* ================= PUBLIC WEBSITE ================= */}
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route path="/about-us" element={<PublicLayout><AboutUs /></PublicLayout>} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/resources" element={<PublicLayout><Resources /></PublicLayout>} />
        <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
        <Route path="/contact-us" element={<PublicLayout><ContactUs /></PublicLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
