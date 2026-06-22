import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { X, Sparkles, Shield, User, Lock, Eye, EyeOff, MoveRight, Mail } from 'lucide-react';
import './Login.css';

export default function Login({ isOpen, onClose, initialRole = 'user' }) {
  const [authMode, setAuthMode] = useState('signin');
  const [loginRole, setLoginRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (loginRole === 'admin') {
        // ── Admin Login ──────────────────────────────────────────
        const res = await axios.post('http://localhost:5000/api/admin/auth/login', {
          email,
          password,
        });
        if (res.data.success) {
          localStorage.setItem('adminToken', res.data.token);
          localStorage.setItem('adminData', JSON.stringify(res.data.admin));
          onClose();
          navigate('/admin/dashboard');
        }

      } else {
        // ── User Login / Signup ──────────────────────────────────
        if (authMode === 'signin') {
          const res = await axios.post('http://localhost:5000/api/user/auth/login', {
            email,
            password,
          });
          if (res.data.success) {
            localStorage.setItem('userToken', res.data.data.accessToken);
            localStorage.setItem('userData', JSON.stringify(res.data.data.user));
            onClose();
            navigate('/user');
          }
        } else {
          // Signup
          if (!name.trim()) {
            setError('Naam likhna zaroori hai.');
            setLoading(false);
            return;
          }
          const res = await axios.post('http://localhost:5000/api/user/auth/signup', {
            name,
            email,
            password,
          });
          if (res.data.success) {
            localStorage.setItem('userToken', res.data.data.accessToken);
            localStorage.setItem('userData', JSON.stringify(res.data.data.user));
            onClose();
            navigate('/user');
          }
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed, dobara try karo');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="auth-fixed-viewport">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={onClose} 
        className="auth-blur-backdrop" 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.94, y: 25 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.94, y: 25 }} 
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="auth-card-sheet"
      >
        <button onClick={onClose} className="auth-close-btn">
          <X className="w-5 h-5" />
        </button>

        <div className="auth-card-split-grid">
          
          {/* Left Side */}
          <div className="auth-visual-sidebar">
            <div className="auth-sidebar-glow" />
            <div className="auth-sidebar-content">
              <div className="auth-sidebar-logo-mark">
                <Sparkles className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h4 className="auth-sidebar-title">
                  {authMode === 'signin' ? 'Secure Access Matrix' : 'Deploy Node Engine'}
                </h4>
                <p className="auth-sidebar-desc">
                  {authMode === 'signin' 
                    ? 'Ensuring multi-tenant encryption standards across synchronous infrastructure nodes safely.' 
                    : 'Initialize your workspace container inside Litify CRM to manage active matters instantly.'}
                </p>
              </div>
              <div className="auth-sidebar-security-badge">
                <Shield className="w-3.5 h-3.5" />
                <span>TLS 1.3 Secure</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="auth-form-workspace">
            <div className="auth-badge-group">
              <span className="auth-badge-text">
                {authMode === 'signin' ? 'Authentication Protocol' : 'Provisioning System'}
              </span>
            </div>

            <h3 className="auth-main-title">
              {authMode === 'signin' ? 'Access Terminal' : 'Create Account'}
            </h3>
            <p className="auth-subtext">
              {authMode === 'signin' 
                ? 'Input system coordinates to interface with localized practice modules.' 
                : 'Register your digital credentials to instantiate a new network tenant.'}
            </p>

            {authMode === 'signin' && (
              <div className="role-toggle-badge-dock">
                <div className="role-track-container" onClick={() => setLoginRole(loginRole === 'user' ? 'admin' : 'user')}>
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
            )}

            {/* Error Message */}
            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.15)',
                border: '1px solid rgba(239,68,68,0.4)',
                borderRadius: '8px',
                padding: '10px 14px',
                color: '#fca5a5',
                fontSize: '13px',
                textAlign: 'center',
                marginBottom: '8px'
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form-fields-stack">
              
              {authMode === 'signup' && (
                <div className="auth-input-wrapper">
                  <User className="auth-field-icon" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Operational Name"
                    className="auth-input-text"
                  />
                </div>
              )}

              <div className="auth-input-wrapper">
                {authMode === 'signup' ? <Mail className="auth-field-icon" /> : <User className="auth-field-icon" />}
                <input 
                  type="text" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={authMode === 'signup' ? "Corporate Email Address" : (loginRole === 'user' ? "Corporate ID or Email" : "Admin Username")} 
                  className="auth-input-text" 
                />
              </div>

              <div className="auth-input-wrapper">
                <Lock className="auth-field-icon" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={authMode === 'signup' ? "Choose Security Passphrase" : "Security Password Phrase"} 
                  className="auth-input-text" 
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-password-toggle-eye">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {authMode === 'signin' && (
                <div className="auth-utility-meta-row">
                  <label className="checkbox-identity-label">
                    <input type="checkbox" className="custom-form-checkbox" />
                    <span>Keep node active</span>
                  </label>
                  <span className="forgot-password-link">Reset Credentials?</span>
                </div>
              )}

              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className={`auth-submit-btn-premium ${loginRole === 'admin' && authMode === 'signin' ? 'admin-gradient' : 'user-gradient'}`}
              >
                {loading ? 'Please wait...' : (authMode === 'signin' ? 'Authenticate Credentials' : 'Initialize Account')} 
                <MoveRight className="w-4 h-4 ml-1" />
              </motion.button>
            </form>

            <div className="auth-view-toggle-footer">
              {authMode === 'signin' ? (
                <p>Don't have a secure workspace? <span onClick={() => { setAuthMode('signup'); setError(''); }} className="footer-action-trigger">Create an account</span></p>
              ) : (
                <p>Already registered on network? <span onClick={() => { setAuthMode('signin'); setError(''); }} className="footer-action-trigger">Sign In instead</span></p>
              )}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
