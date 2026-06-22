import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Activity, Sparkles, MoveRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Login from '../Login/Login';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [loginRole, setModalRole] = useState('user');
  const location = useLocation();

  const triggerAuthGate = (role) => {
    setModalRole(role);
    setAuthModalOpen(true);
    setIsOpen(false);
  };

  const menuItems = [
    { name: 'About Us', path: '/about-us' },
    { name: 'Services', path: '/services' },
    { name: 'Resources', path: '/resources' },
<<<<<<< HEAD
    { name: 'Contact Us', path: '/contact-us' },
    { name: 'Dashboard', path: '/user-dashboard' }
=======
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact Us', path: '/contact-us' },
>>>>>>> 5ff331aa8d3748ab9aad2021919677bb9775df23
  ];

  return (
    <div className="navbar-wrapper">
      {/* Moving Announcement Bar */}
      <div className="announcement-bar">
        <div className="marquee-track">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="marquee-segment">
              <span className="announcement-text">
                <Sparkles className="icon-sparkle" /> TechCRM ACE: Agentic Case Expert platform is now active globally
              </span>
              <span className="bullet">•</span>
              <span className="cta-link">
                Schedule Live Architecture Review <MoveRight className="arrow-icon" />
              </span>
              <span className="bullet">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navigation Bar Container */}
      <nav className="main-nav">
        <div className="nav-container">
          {/* Logo Group */}
          <Link to="/" className="logo-group">
            <motion.div whileHover={{ scale: 1.05, rotate: 180 }} transition={{ duration: 0.4 }} className="logo-box">
              <Activity className="logo-icon" />
            </motion.div>
            <span className="logo-text">
              TECH<span className="logo-accent">|crm</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="nav-links">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'nav-item-active' : ''}`}
              >
                <span>{item.name}</span>
                <ChevronDown className="chevron" />
              </Link>
            ))}
          </div>

          {/* Right Action Trigger Deck */}
          <div className="nav-actions">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => triggerAuthGate('user')}
              className="btn-signin desktop-only-btn"
            >
              Sign In
            </motion.button>

            {/* Mobile menu toggle */}
            <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X className="toggle-icon" /> : <Menu className="toggle-icon" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mobile-drawer-slate"
          >
            <div className="drawer-links-stack">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="drawer-nav-item"
                >
                  <span>{item.name}</span>
                  <ChevronDown className="drawer-chevron" />
                </Link>
              ))}
              <div className="drawer-action-row">
                <button className="btn-drawer-signin" onClick={() => triggerAuthGate('user')}>
                  Sign In to Platform
                </button>
                <button className="btn-drawer-admin" onClick={() => triggerAuthGate('admin')}>
                  Access Admin Portal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AUTH MODAL */}
      <AnimatePresence>
        {authModalOpen && (
          <Login isOpen={authModalOpen} initialRole={loginRole} onClose={() => setAuthModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
