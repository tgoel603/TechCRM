import React, { useState } from 'react';
import { ChevronDown, Menu, X, Activity, Sparkles, MoveRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar-wrapper">
      {/* Moving Announcement Bar */}
      <div className="announcement-bar">
        <div className="marquee-track">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="marquee-segment">
              <span className="announcement-text">
                <Sparkles className="icon-sparkle animate-spin" /> TechCRM ACE: Agentic Case Expert platform is now active globally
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

      {/* Main Bar Navigation */}
      <nav className="main-nav">
        <div className="nav-container">
          <div className="logo-group">
            <motion.div whileHover={{ scale: 1.05, rotate: 90 }} className="logo-box">
              <Activity className="logo-icon" />
            </motion.div>
            <span className="logo-text">LITIFY<span className="logo-accent">|crm</span></span>
          </div>

          <div className="nav-links">
            {['Product', 'Solutions', 'Customers', 'Resources'].map((item) => (
              <div key={item} className="nav-item group">
                <span>{item}</span>
                <ChevronDown className="chevron" />
              </div>
            ))}
          </div>

          <div className="nav-actions">
            <button className="btn-login">Log In</button>
            <motion.button whileTap={{ scale: 0.95 }} className="btn-demo">
              Request Demo
            </motion.button>
          </div>
        </div>
      </nav>
    </div>
  );
}