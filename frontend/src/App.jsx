<<<<<<< HEAD
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
=======
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import AboutUs from './pages/AboutUs/AboutUs';
import Services from './pages/Services/Services';
import Resources from './pages/Resources/Resources';
import ContactUs from './pages/ContactUs/ContactUs';
import Pricing from './pages/Pricing/Pricing';
>>>>>>> 5ff331aa8d3748ab9aad2021919677bb9775df23

// Public Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// Public Pages
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Services from "./pages/Services/Services";
import Resources from "./pages/Resources/Resources";
import ContactUs from "./pages/ContactUs/ContactUs";

// ================= ADMIN =================
import AdminLayout from "./admin/components/AdminLayout/AdminLayout";
import AdminLogin from "./admin/pages/AdminLogin/AdminLogin";
import Dashboard from "./admin/pages/Dashboard/Dashboard";
import Cases from "./admin/pages/Cases/Cases";
import Appointments from "./admin/pages/Appointments/Appointments";
import Billing from "./admin/pages/Billing/Billing";

// ================= USER =================
import UserLayout from "./user/components/UserLayout/UserLayout";
import UserDashboard from "./user/pages/UserDashboard/Dashboard/Dashboard";
import UserCases from "./user/pages/UserDashboard/Cases/Cases";
import UserAppointment from "./user/pages/UserDashboard/Appointment/Appointment";
import UserBilling from "./user/pages/UserDashboard/Billing/Billing";
import Clients from "./user/pages/UserDashboard/Clients/Clients";
import Communications from "./user/pages/UserDashboard/Communications/Communications";
import Contracts from "./user/pages/UserDashboard/Contracts/Contracts";
import Documents from "./user/pages/UserDashboard/Documents/Documents";
import Hearings from "./user/pages/UserDashboard/Hearings/Hearings";
import Reports from "./user/pages/UserDashboard/Reports/Reports";
import Settings from "./user/pages/UserDashboard/Settings/Settings";
import Tasks from "./user/pages/UserDashboard/Tasks/Tasks";
import Team from "./user/pages/UserDashboard/Team/Team";
import AI from "./user/pages/UserDashboard/AI/AI";
import AIAssistant from "./user/pages/UserDashboard/AIAssistant/AIAssistant";
import {
  AccountSettingsPage,
  MyCalendarPage,
  MyProfilePage,
} from "./user/pages/UserDashboard/AccountPages/AccountPages";
import "./user/responsive.css";

function App() {
  return (
    <Router>
<<<<<<< HEAD
      <Routes>

        {/* ================= PUBLIC WEBSITE ================= */}
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <main
                style={{
                  minHeight: "85vh",
                  width: "100%",
                  position: "relative",
                }}
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about-us" element={<AboutUs />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/resources" element={<Resources />} />
                  <Route path="/contact-us" element={<ContactUs />} />
                </Routes>
              </main>
              <Footer />
            </>
          }
        />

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
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="cases" element={<UserCases />} />
          <Route path="appointment" element={<UserAppointment />} />
          <Route path="billing" element={<UserBilling />} />
          <Route path="clients" element={<Clients />} />
          <Route path="communications" element={<Communications />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="documents" element={<Documents />} />
          <Route path="hearings" element={<Hearings />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="team" element={<Team />} />
          <Route path="ai" element={<AI />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="profile" element={<MyProfilePage />} />
          <Route path="calendar" element={<MyCalendarPage />} />
          <Route path="account-settings" element={<AccountSettingsPage />} />
        </Route>

      </Routes>
=======
      <Navbar />
      {/* Dynamic Master Viewport Gate Container */}
      <main style={{ minHeight: '85vh', width: '100%', position: 'relative' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact-us" element={<ContactUs />} />
        </Routes>
      </main>
      <Footer />
>>>>>>> 5ff331aa8d3748ab9aad2021919677bb9775df23
    </Router>
  );
}

export default App;
