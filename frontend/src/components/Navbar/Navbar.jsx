import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Sparkles, MoveRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../../assets/ASL-Legaltech-CRM.png";
import { useAuthModal } from '../../context/AuthModalContext';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false); // desktop hover dropdown
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false); // mobile drawer accordion
  const location = useLocation();
  const { openAuthModal } = useAuthModal();

  const triggerAuthGate = (role) => {
    openAuthModal('signin', role);
    setIsOpen(false);
  };

  const solutionLinks = [
    { name: 'Individual Advocates', path: '/solutions/individual-advocates' },
    { name: 'Law Firms', path: '/solutions/law-firms' },
    { name: 'Corporate Legal Teams', path: '/solutions/corporate-legal-teams' },
    { name: 'Legal Consultants', path: '/solutions/legal-consultants' },
    { name: 'Government Panels', path: '/solutions/government-panels' },
    { name: 'Legal Startups', path: '/solutions/legal-startups' },
  ];

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Solutions', path: '/services', children: solutionLinks }, // 👈 updated
    { name: 'Resources', path: '/resources' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact Us', path: '/contact-us' }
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
            <motion.img
              src={logo}
              alt="ASL LegalTech CRM"
              className="navbar-logo"
              whileHover={{ scale: 1.04, y: -2 }}
              transition={{ duration: 0.25 }}
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="nav-links">
            {menuItems.map((item) => (
              item.children ? (
                <div
                  key={item.name}
                  className="nav-item-dropdown-wrap"
                  onMouseEnter={() => setSolutionsOpen(true)}
                  onMouseLeave={() => setSolutionsOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`nav-item ${location.pathname.startsWith('/services') || location.pathname.startsWith('/solutions') ? 'nav-item-active' : ''}`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`chevron ${solutionsOpen ? 'chevron-open' : ''}`} />
                  </Link>

                  <AnimatePresence>
                    {solutionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="solutions-dropdown"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="solutions-dropdown-item"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`nav-item ${location.pathname === item.path ? 'nav-item-active' : ''}`}
                >
                  <span>{item.name}</span>
                </Link>
              )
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
                item.children ? (
                  <div key={item.name} className="drawer-accordion">
                    <div className="drawer-accordion-head">
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className="drawer-nav-item drawer-nav-item-flex"
                      >
                        <span>{item.name}</span>
                      </Link>
                      <button
                        className="drawer-accordion-toggle"
                        onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                        aria-label="Toggle Solutions submenu"
                      >
                        <ChevronDown
                          className={`drawer-chevron ${mobileSolutionsOpen ? 'drawer-chevron-open' : ''}`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileSolutionsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="drawer-submenu"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setIsOpen(false)}
                              className="drawer-submenu-item"
                            >
                              {child.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="drawer-nav-item"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="drawer-chevron" />
                  </Link>
                )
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
    </div>
  );
}