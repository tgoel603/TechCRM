 import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import AboutUs from './pages/AboutUs/AboutUs';
import Services from './pages/Services/Services';
import Resources from './pages/Resources/Resources';
import ContactUs from './pages/ContactUs/ContactUs';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin/AdminLogin';
import Dashboard from './admin/pages/Dashboard/Dashboard';
import Users from './admin/pages/Users/Users';
import Leads from './admin/pages/Leads/Leads';
import Cases from './admin/pages/Cases/Cases';
import Lawyers from './admin/pages/Lawyers/Lawyers';
import Appointments from './admin/pages/Appointments/Appointments';
import Documents from './admin/pages/Documents/Documents';
import Billing from './admin/pages/Billing/Billing';
import Reports from './admin/pages/Reports/Reports';
import Settings from './admin/pages/Settings/Settings';

// Admin Protected Route & Context
import AdminRoutes from './admin/routes/AdminRoutes';
import { AdminAuthProvider } from './admin/context/AdminAuthContext';

// Navbar/Footer sirf landing pages pe dikhao
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminPage && <Navbar />}
      <main style={{ minHeight: '85vh', width: '100%', position: 'relative' }}>
        {children}
      </main>
      {!isAdminPage && <Footer />}
    </>
  );
};

export default function App() {
  return (
    <AdminAuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Landing Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact-us" element={<ContactUs />} />

            {/* Admin Login — Public */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Admin Protected Routes */}
            <Route element={<AdminRoutes />}>
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/leads" element={<Leads />} />
              <Route path="/admin/cases" element={<Cases />} />
              <Route path="/admin/lawyers" element={<Lawyers />} />
              <Route path="/admin/appointments" element={<Appointments />} />
              <Route path="/admin/documents" element={<Documents />} />
              <Route path="/admin/billing" element={<Billing />} />
              <Route path="/admin/reports" element={<Reports />} />
              <Route path="/admin/settings" element={<Settings />} />
            </Route>
          </Routes>
        </Layout>
      </Router>
    </AdminAuthProvider>
  );
}