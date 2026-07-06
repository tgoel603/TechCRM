import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogPost from './pages/Resources/blogs/BlogPost';
// Auth Modal Context
import { AuthModalProvider } from "./context/AuthModalContext";
import Login from "./components/Login/Login";

// Public Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
// Public Pages
import Home from "./pages/Home/Home";
import AboutUs from "./pages/AboutUs/AboutUs";
import Resources from "./pages/Resources/Resources";
import Pricing from "./pages/Pricing/Pricing";
import ContactUs from "./pages/ContactUs/ContactUs";
import Services from './pages/Services/Services';
import IndividualAdvocates from './pages/Solutions/IndividualAdvocates';
import LawFirms from './pages/Solutions/LawFirms';
import CorporateLegalTeams from './pages/Solutions/CorporateLegalTeams';
import LegalConsultants from './pages/Solutions/LegalConsultants';
import GovernmentPanels from './pages/Solutions/GovernmentPanels';
import LegalStartups from './pages/Solutions/LegalStartups';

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
    <AuthModalProvider>
      <Router>
        <ScrollToTop />

        {/* Mounted once, globally — controlled entirely via useAuthModal() */}
        <Login />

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

          <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />

          <Route path="/solutions/individual-advocates" element={<PublicLayout><IndividualAdvocates /></PublicLayout>} />
          <Route path="/solutions/law-firms" element={<PublicLayout><LawFirms /></PublicLayout>} />
          <Route path="/solutions/corporate-legal-teams" element={<PublicLayout><CorporateLegalTeams /></PublicLayout>} />
          <Route path="/solutions/legal-consultants" element={<PublicLayout><LegalConsultants /></PublicLayout>} />
          <Route path="/solutions/government-panels" element={<PublicLayout><GovernmentPanels /></PublicLayout>} />
          <Route path="/solutions/legal-startups" element={<PublicLayout><LegalStartups /></PublicLayout>} />

          <Route path="/resources/:slug" element={<PublicLayout><BlogPost /></PublicLayout>} />
          <Route path="/about-us" element={<PublicLayout><AboutUs /></PublicLayout>} />
          <Route path="/resources" element={<PublicLayout><Resources /></PublicLayout>} />
          <Route path="/pricing" element={<PublicLayout><Pricing /></PublicLayout>} />
          <Route path="/contact-us" element={<PublicLayout><ContactUs /></PublicLayout>} />
        </Routes>
      </Router>
    </AuthModalProvider>
  );
}

export default App;