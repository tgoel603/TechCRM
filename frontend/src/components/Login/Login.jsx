import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Lock, Eye, EyeOff, MoveRight, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuthModal } from '../../context/AuthModalContext';
import './Login.css';

export default function Login() {
  const { isOpen, authMode, role: loginRole, closeAuthModal, setAuthMode, setRole } = useAuthModal();
  const [showPassword, setShowPassword] = useState(false);

  // Form input states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [resetEmail, setResetEmail] = useState('');

  // Status popups states
  const [statusMessage, setStatusMessage] = useState(null);
  const [statusType, setStatusType] = useState(''); // 'error' or 'success'

  // Modal band hote hi form reset ho jaye
  useEffect(() => {
    if (!isOpen) {
      setStatusMessage(null);
      setUsername('');
      setPassword('');
      setFullName('');
      setResetEmail('');
      setShowPassword(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Form handle functions
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(null); // Clear old messages

    if (authMode === 'signin') {
      // Dummy check system
      // User test: username="user", password="password"
      // Admin test: username="admin", password="password"
      if (loginRole === 'user' && username === 'user' && password === 'password') {
        setStatusType('success');
        setStatusMessage('Sign In Successful! Loading your dashboard...');
      } else if (loginRole === 'admin' && username === 'admin' && password === 'password') {
        setStatusType('success');
        setStatusMessage('Admin Access Granted! Loading Control Room...');
      } else {
        setStatusType('error');
        setStatusMessage('Invalid username or password. Please try again.');
      }
    } 
    
    else if (authMode === 'signup') {
      // Mock registration success
      setStatusType('success');
      setStatusMessage('Account created successfully! You can sign in now.');
      setTimeout(() => {
        setAuthMode('signin');
        setStatusMessage(null);
      }, 2000);
    } 
    
    else if (authMode === 'reset') {
      // Mock reset email success
      setStatusType('success');
      setStatusMessage(`Password reset link sent to ${resetEmail}`);
      setResetEmail('');
    }
  };

  const toggleRole = () => {
    setRole(loginRole === 'user' ? 'admin' : 'user');
    setStatusMessage(null); // Switch karte hi error clear karein
  };

  return (
    <div className="auth-fixed-viewport">
      {/* Background Blur Overlay */}
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={closeAuthModal} 
        className="auth-blur-backdrop" 
      />
      
      {/* Centered Auth Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.95, y: 20 }} 
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="auth-card-sheet"
      >
        <button onClick={closeAuthModal} className="auth-close-btn">
          <X className="w-5 h-5" />
        </button>

        <div className="auth-form-workspace">
          
          {/* Header Title Information */}
          <div className="auth-header-center">
            <div className="auth-badge-group">
              <span className="auth-badge-text">
                {authMode === 'signup' && 'New Account Workspace'}
                {authMode === 'reset' && 'Account Recovery'}
              </span>
            </div>

            <h3 className="auth-main-title">
              {authMode === 'signin' && 'Sign In'}
              {authMode === 'signup' && 'Create Account'}
              {authMode === 'reset' && 'Reset Password'}
            </h3>
            <p className="auth-subtext">
              {authMode === 'signin' && 'Enter your credentials to access your account.'}
              {authMode === 'signup' && 'Fill in your details to open a new digital workspace.'}
              {authMode === 'reset' && 'Enter your email address to recover your credentials.'}
            </p>
          </div>

          {/* Dynamic Popup Status Box */}
          <AnimatePresence>
            {statusMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`auth-status-popup ${statusType}`}
              >
                {statusType === 'error' ? <AlertCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                <span>{statusMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Role Persona Switcher (Only visible on Sign In mode) */}
          {authMode === 'signin' && (
            <div className="role-toggle-badge-dock">
              <div className="role-track-container" onClick={toggleRole}>
                <motion.div 
                  className="role-active-bg-pill"
                  animate={{ x: loginRole === 'admin' ? '100%' : '0%' }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
                <span className={`role-label-span ${loginRole === 'user' ? 'text-dark-active' : ''}`}>
                  <User className="w-3.5 h-3.5 mr-1 inline-block" /> User Access
                </span>
                <span className={`role-label-span ${loginRole === 'admin' ? 'text-dark-active' : ''}`}>
                  <Lock className="w-3.5 h-3.5 mr-1 inline-block" /> Admin Gate
                </span>
              </div>
            </div>
          )}

          {/* Form Action Fields */}
          <form onSubmit={handleAuthSubmit} className="auth-form-fields-stack">
            
            {/* SIGN UP: Full Name Input Field */}
            {authMode === 'signup' && (
              <div className="auth-input-wrapper">
                <User className="auth-field-icon" />
                <input 
                  type="text" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Full Name" 
                  className="auth-input-text" 
                />
              </div>
            )}

            {/* RESET PASSWORD: Email Only View */}
            {authMode === 'reset' ? (
              <div className="auth-input-wrapper">
                <Mail className="auth-field-icon" />
                <input 
                  type="email" 
                  required 
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter Registered Email Address" 
                  className="auth-input-text" 
                />
              </div>
            ) : (
              /* SIGN IN & SIGN UP: Standard User Field */
              <div className="auth-input-wrapper">
                {authMode === 'signup' ? <Mail className="auth-field-icon" /> : <User className="auth-field-icon" />}
                <input 
                  type="text" 
                  required 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={authMode === 'signup' ? "Email Address" : (loginRole === 'user' ? "Username or Email" : "Admin ID (use 'admin')")} 
                  className="auth-input-text" 
                />
              </div>
            )}

            {/* SIGN IN & SIGN UP: Password Input Field */}
            {authMode !== 'reset' && (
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
            )}

            {/* Utility elements: Keep logged in & Forgot Link */}
            {authMode === 'signin' && (
              <div className="auth-utility-meta-row">
                <label className="checkbox-identity-label">
                  <input type="checkbox" />
                  <span>Keep me signed in</span>
                </label>
                <span onClick={() => { setAuthMode('reset'); setStatusMessage(null); }} className="forgot-password-link">
                  Reset Credentials?
                </span>
              </div>
            )}

            {/* Submit Action Buttons */}
            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit" 
              className={`auth-submit-btn-premium ${loginRole === 'admin' && authMode === 'signin' ? 'admin-gradient' : 'user-gradient'}`}
            >
              {authMode === 'signin' && 'Sign In Now'}
              {authMode === 'signup' && 'Create Account'}
              {authMode === 'reset' && 'Send Reset Link'}
              <MoveRight className="w-4 h-4 ml-2" />
            </motion.button>
          </form>

          {/* Bottom Nav Footer to Switch UI Viewports */}
          <div className="auth-view-toggle-footer">
            {authMode === 'signin' && (
              <p>Don't have an account? <span onClick={() => { setAuthMode('signup'); setStatusMessage(null); }} className="footer-action-trigger">Create one here</span></p>
            )}
            {authMode === 'signup' && (
              <p>Already have an account? <span onClick={() => { setAuthMode('signin'); setStatusMessage(null); }} className="footer-action-trigger">Sign In instead</span></p>
            )}
            {authMode === 'reset' && (
              <p>Remembered your password? <span onClick={() => { setAuthMode('signin'); setStatusMessage(null); }} className="footer-action-trigger">Back to Sign In</span></p>
            )}
          </div>
        </div>

      </motion.div>
    </div>
  );
}