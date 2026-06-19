import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, PhoneCall, Terminal, Cpu, Database, Network } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('demo'); // 'demo' or 'contact'
  const [formSubmitted, setFormSubmitted] = useState(false);

  const triggerModal = (type) => {
    setModalType(type);
    setModalOpen(true);
    setFormSubmitted(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="cta-wrapper">
      <div className="cta-inner-container">
        {/* Blue Gradient Panel Match to image_ee7781.jpg */}
        <div className="blue-gradient-panel">
          <div className="radial-glow-layer" />
          
          <div className="panel-content-lock">
            <h2 className="panel-headline">
              Unify operations with an <br /> <span >Agentic</span> infrastructure
            </h2>
            <p className="panel-body-text">
              Consolidate distributed multi-tenant law practices onto an asynchronous action framework. Orchestrate sub-millisecond conflict scans, native LEDES routing matrices, and secure metadata compilation loops effortlessly.
            </p>
            
            {/* Dual Action Dock Array */}
            <div className="panel-action-dock">
              <motion.button 
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerModal('demo')}
                className="btn-cta-primary"
              >
                <Terminal className="w-4 h-4 mr-2 inline" /> Initialize Demo Instance
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => triggerModal('contact')}
                className="btn-cta-secondary"
              >
                <Cpu className="w-4 h-4 mr-2 inline" /> Connect Systems Expert
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Eye-Catchy Form Modal Overlay */}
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
              initial={{ opacity: 0, scale: 0.93, y: 30 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.93, y: 30 }} 
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="modal-card-sheet-premium"
            >
              <button onClick={() => setModalOpen(false)} className="modal-close-btn">
                <X className="w-5 h-5" />
              </button>

              {/* Split Content Grid Block */}
              <div className="modal-split-grid">
                
                {/* Left Visual Badge Column */}
                <div className="modal-visual-sidebar">
                  <div className="sidebar-glow-node" />
                  <div className="sidebar-content-wrapper">
                    <div className="sidebar-logo-mark">
                      <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="sidebar-title-heading">TechCRM Core Systems</h4>
                      <p className="sidebar-desc-text">Asynchronous system validation running high-density concurrent ingestion tasks safely across decoupled cluster layers.</p>
                    </div>
                    <div className="sidebar-metric-badge">
                      <span className="badge-pulse-indicator" />
                      <span>Node Cluster: Active</span>
                    </div>
                  </div>
                </div>

                {/* Right Form Fields Column */}
                <div className="modal-form-workspace">
                  {!formSubmitted ? (
                    <form onSubmit={handleFormSubmit} className="modal-form-fields">
                      <div className="modal-badge-group">
                        <span className="modal-badge-text">
                          {modalType === 'demo' ? 'Deployment Token' : 'System Integration Request'}
                        </span>
                      </div>
                      
                      <h3 className="modal-main-title">
                        {modalType === 'demo' ? 'Provision Demo Sandbox' : 'Contact Infrastructure Team'}
                      </h3>
                      <p className="modal-subtext">
                        {modalType === 'demo' 
                          ? 'Map custom database schemas and agentic pipeline settings to your technical practice track.' 
                          : 'Configure real-time API sync maps and microservice allocation rules with our core engineers.'}
                      </p>

                      <div className="form-input-grid-fields">
                        <div className="input-with-icon-wrapper">
                          <Terminal className="input-field-icon" />
                          <input type="text" required placeholder="Lead Systems Engineer Name" className="form-input-text" />
                        </div>

                        <div className="input-with-icon-wrapper">
                          <Database className="input-field-icon" />
                          <input type="email" required placeholder="Corporate Network Email" className="form-input-text" />
                        </div>

                        <div className="input-with-icon-wrapper">
                          <Network className="input-field-icon" />
                          <input type="tel" required placeholder="Direct Extension Number" className="form-input-text" />
                        </div>

                        <div className="input-with-icon-wrapper">
                          <textarea rows="3" placeholder="Describe your data layer parameters, legacy CRM stack, or monthly volume load metrics..." className="form-textarea-text" />
                        </div>
                        
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit" 
                          className="form-submit-btn-premium"
                        >
                          Submit Core Credentials <Send className="w-4 h-4 ml-1" />
                        </motion.button>
                      </div>
                    </form>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      className="success-state-container"
                    >
                      <div className="success-icon-shield">
                        <Sparkles className="w-8 h-8 text-emerald-500" />
                      </div>
                      <h3 className="success-main-title">Handshake Instantiated</h3>
                      <p className="success-desc-text">
                        Your architectural configuration request has locked securely. Access token keys and API framework templates will be routed to your network address shortly.
                      </p>
                      <button onClick={() => setModalOpen(false)} className="btn-success-close">Dismiss Terminal</button>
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