import React, { useState } from 'react';
import { ChevronDown, Menu, X, Activity, Sparkles, MoveRight, Shield, User, Lock, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [loginRole, setModalRole] = useState('user'); // 'user' or 'admin'
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const triggerAuthGate = (role) => {
    setModalRole(role);
    setAuthError('');
    setCredentials({ email: '', password: '' });
    setAuthModalOpen(true);
    setIsOpen(false); // Closes mobile drawer if active
  };

  const handleCredentialChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/${loginRole}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('techcrmAuth', JSON.stringify({
        token: data.token,
        user: data.user,
      }));
      setAuthModalOpen(false);

      if (data.user.role === 'user') {
        window.history.pushState({}, '', '/user-dashboard');
        window.dispatchEvent(new Event('techcrm-auth-change'));
      } else {
        setAuthError('Admin login successful. Admin dashboard route is ready for the admin developer.');
      }
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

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

      {/* Main Navigation Bar Container */}
      <nav className="main-nav">
        <div className="nav-container">
          
          {/* Logo Group */}
          <div className="logo-group">
            <motion.div whileHover={{ scale: 1.05, rotate: 180 }} transition={{ duration: 0.4 }} className="logo-box">
              <Activity className="logo-icon" />
            </motion.div>
            <span className="logo-text">LITIFY<span className="logo-accent">|crm</span></span>
          </div>

          {/* Desktop Nav Links (Hidden on Tablet/Mobile) */}
          <div className="nav-links">
            {['Product', 'Solutions', 'Customers', 'Resources'].map((item) => (
              <div key={item} className="nav-item group">
                <span>{item}</span>
                <ChevronDown className="chevron" />
              </div>
            ))}
          </div>

          {/* Right Action Trigger Deck */}
          <div className="nav-actions">
            <motion.button 
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }} 
              onClick={() => triggerAuthGate('user')}
              className="btn-demo desktop-only-btn"
            >
              Sign In
            </motion.button>

            {/* Mobile/Tablet Drawer Toggle Button */}
            <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* 📱 RESPONSIVE MOBILE & TABLET DRAWER OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mobile-drawer-slate"
          >
            <div className="drawer-links-stack">
              {['Product', 'Solutions', 'Customers', 'Resources'].map((item) => (
                <div key={item} className="drawer-nav-item">
                  <span>{item}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              ))}
              <div className="drawer-action-row">
                <button className="btn-drawer-signin" onClick={() => triggerAuthGate('user')}>Sign In to Platform</button>
                <button className="btn-drawer-admin" onClick={() => triggerAuthGate('admin')}>Access Admin Portal</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔥 INTERACTIVE DUAL TENANT LOGIN HUB */}
      <AnimatePresence>
        {authModalOpen && (
          <div className="auth-fixed-viewport">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setAuthModalOpen(false)} 
              className="auth-blur-backdrop" 
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.94, y: 25 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.94, y: 25 }} 
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="auth-card-sheet"
            >
              <button onClick={() => setAuthModalOpen(false)} className="auth-close-btn">
                <X className="w-5 h-5" />
              </button>

              <div className="auth-card-split-grid">
                
                {/* Left Side Aesthetic Identity Panel (Hidden on Mobile viewports) */}
                <div className="auth-visual-sidebar">
                  <div className="auth-sidebar-glow" />
                  <div className="auth-sidebar-content">
                    <div className="auth-sidebar-logo-mark">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="auth-sidebar-title">Secure Access Matrix</h4>
                      <p className="auth-sidebar-desc">Ensuring multi-tenant encryption standards across synchronous infrastructure nodes safely.</p>
                    </div>
                    <div className="auth-sidebar-security-badge">
                      <Shield className="w-3.5 h-3.5" />
                      <span>TLS 1.3 Secure</span>
                    </div>
                  </div>
                </div>

                {/* Right Side Form Action Workspace */}
                <div className="auth-form-workspace">
                  <div className="auth-badge-group">
                    <span className="auth-badge-text">Authentication Protocol</span>
                  </div>

                  <h3 className="auth-main-title">Access Terminal</h3>
                  <p className="auth-subtext">Input system coordinates to interface with localized practice modules.</p>

                  {/* Dual Persona Switch Switch Block */}
                  <div className="role-toggle-badge-dock">
                    <div className="role-track-container" onClick={() => setModalRole(loginRole === 'user' ? 'admin' : 'user')}>
                      <motion.div 
                        className="role-active-bg-pill"
                        animate={{ x: loginRole === 'admin' ? '100%' : '0%' }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                      <span className={`role-label-span ${loginRole === 'user' ? 'text-dark-active' : ''}`}>
                        <User className="w-3.5 h-3.5 mr-1 inline-block" /> User Access
                      </span>
                      <span className={`role-label-span ${loginRole === 'admin' ? 'text-dark-active' : ''}`}>
                        <Shield className="w-3.5 h-3.5 mr-1 inline-block" /> Admin Gate
                      </span>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <form onSubmit={handleAuthSubmit} className="auth-form-fields-stack">
                    <div className="auth-input-wrapper">
                      <User className="auth-field-icon" />
                      <input 
                        type="email" 
                        name="email"
                        value={credentials.email}
                        onChange={handleCredentialChange}
                        required 
                        placeholder={loginRole === 'user' ? "User email address" : "Admin email address"} 
                        className="auth-input-text" 
                      />
                    </div>

                    <div className="auth-input-wrapper">
                      <Lock className="auth-field-icon" />
                      <input 
                        type={showPassword ? "text" : "password"} 
                        name="password"
                        value={credentials.password}
                        onChange={handleCredentialChange}
                        required 
                        placeholder="Security Password Phrase" 
                        className="auth-input-text" 
                      />
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)} 
                        className="auth-password-toggle-eye"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="auth-utility-meta-row">
                      <label className="checkbox-identity-label">
                        <input type="checkbox" className="custom-form-checkbox" />
                        <span>Keep node active</span>
                      </label>
                      <span className="forgot-password-link">Reset Credentials?</span>
                    </div>

                    {authError && <div className="auth-inline-message">{authError}</div>}

                    <motion.button 
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit" 
                      disabled={authLoading}
                      className={`auth-submit-btn-premium ${loginRole === 'admin' ? 'admin-gradient' : 'user-gradient'}`}
                    >
                      {authLoading ? 'Checking Credentials' : 'Authenticate Credentials'} <MoveRight className="w-4 h-4 ml-1" />
                    </motion.button>
                  </form>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
