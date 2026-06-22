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

export default function App() {
  return (
    <Router>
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
    </Router>
  );
}