import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, Laptop, Phone, Mail, User } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('demo'); // 'demo' or 'contact'
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form input field local states
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userMessage, setUserMessage] = useState('');

  const triggerModal = (type) => {
    setModalType(type);
    setModalOpen(true);
    setFormSubmitted(false);
    // Clear old inputs on re-open
    setUserName('');
    setUserEmail('');
    setUserPhone('');
    setUserMessage('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="cta-wrapper">
      <div className="cta-inner-container">
        
        {/* Main Banner Block */}
        <div className="blue-gradient-panel">
          <div className="radial-glow-layer" />
          
          <div className="panel-content-lock">
            <h2 className="panel-headline">
              Manage your business <br /> effortlessly in one place
            </h2>
            <p className="panel-body-text">
              Bring your clients, team operations, and data together securely. 
              Automate your daily repetitive tasks and save manual setup time every single week.
            </p>
            
            {/* Call to Action Buttons */}
            <div className="panel-action-dock">
              <motion.button 
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerModal('demo')}
                className="btn-cta-primary"
              >
                <Laptop className="w-4 h-4" /> Book a Free Demo
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerModal('contact')}
                className="btn-cta-secondary"
              >
                <Phone className="w-4 h-4" /> Talk to an Expert
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Pop-up Interactive Dialog Box */}
      <AnimatePresence>
        {modalOpen && (
          <div className="modal-fixed-viewport">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setModalOpen(false)} 
              className="modal-blur-backdrop" 
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.96, y: 15 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.96, y: 15 }} 
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="modal-card-sheet-premium"
            >
              <button onClick={() => setModalOpen(false)} className="modal-close-btn">
                <X className="w-4 h-4" />
              </button>

              <div className="modal-split-grid">
                
                {/* Left Side Aesthetic Info Sidebar */}
                <div className="modal-visual-sidebar">
                  <div className="sidebar-glow-node" />
                  <div className="sidebar-content-wrapper">
                    <div className="sidebar-logo-mark">
                      <Sparkles className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="sidebar-title-heading">TechCRM Platform</h4>
                      <p className="sidebar-desc-text">
                        A simple, easy-to-use business management system built to grow alongside your team.
                      </p>
                    </div>
                    <div className="sidebar-metric-badge">
                      <span className="badge-pulse-indicator" />
                      <span>Server: Online</span>
                    </div>
                  </div>
                </div>

                {/* Right Side Form Panel */}
                <div className="modal-form-workspace">
                  {!formSubmitted ? (
                    <form onSubmit={handleFormSubmit} className="modal-form-fields">
                      <div className="modal-badge-group">
                        <span className="modal-badge-text">
                          {modalType === 'demo' ? 'Free Product Tour' : 'Direct Message'}
                        </span>
                      </div>
                      
                      <h3 className="modal-main-title">
                        {modalType === 'demo' ? 'Request a Demo' : 'Get in Touch'}
                      </h3>
                      <p className="modal-subtext">
                        {modalType === 'demo' 
                          ? 'Fill out this form to get a custom walkthrough of our platform.' 
                          : 'Have questions? Leave us a message and we will respond within 24 hours.'}
                      </p>

                      <div className="form-input-grid-fields">
                        {/* Name Input field */}
                        <div className="input-with-icon-wrapper">
                          <User className="input-field-icon" />
                          <input 
                            type="text" 
                            required 
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            placeholder="Your Full Name" 
                            className="form-input-text" 
                          />
                        </div>

                        {/* Email Input field */}
                        <div className="input-with-icon-wrapper">
                          <Mail className="input-field-icon" />
                          <input 
                            type="email" 
                            required 
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            placeholder="Email Address" 
                            className="form-input-text" 
                          />
                        </div>

                        {/* Phone Input field */}
                        <div className="input-with-icon-wrapper">
                          <Phone className="input-field-icon" />
                          <input 
                            type="tel" 
                            required 
                            value={userPhone}
                            onChange={(e) => setUserPhone(e.target.value)}
                            placeholder="Phone Number" 
                            className="form-input-text" 
                          />
                        </div>

                        {/* Message / Description area */}
                        <div className="input-with-icon-wrapper">
                          <textarea 
                            rows="2" 
                            value={userMessage}
                            onChange={(e) => setUserMessage(e.target.value)}
                            placeholder="Message or requirements (Optional)..." 
                            className="form-textarea-text" 
                          />
                        </div>
                        
                        {/* Form Submit Button */}
                        <motion.button 
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          type="submit" 
                          className="form-submit-btn-premium"
                        >
                          Submit Info <Send className="w-3.5 h-3.5 ml-1" />
                        </motion.button>
                      </div>
                    </form>
                  ) : (
                    /* Clean Success Screen State */
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      className="success-state-container"
                    >
                      <div className="success-icon-shield">
                        <Sparkles className="w-6 h-6 text-emerald-500" />
                      </div>
                      <h3 className="success-main-title">Thank You!</h3>
                      <p className="success-desc-text">
                        Your submission has been safely received. Our team will get back to you shortly.
                      </p>
                      <button onClick={() => setModalOpen(false)} className="btn-success-close">
                        Close
                      </button>
                    </motion.div>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}