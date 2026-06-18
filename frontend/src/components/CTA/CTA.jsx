import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send } from 'lucide-react';
import './CTA.css';

export default function CTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="cta-wrapper">
      <div className="cta-inner-container">
        {/* Blue Panel Container Section View - Reference Screenshot 2026-06-18 120044.jpg */}
        <div className="blue-gradient-panel">
          <div className="radial-glow-layer" />
          
          <div className="panel-content-lock">
            <h2 className="panel-headline">
              Get more with an <br /> <span className="font-serif-premium italic panel-title-serif">enterprise</span> platform.
            </h2>
            <p className="panel-body-text">
              Start getting better business outcomes for your team and better legal outcomes for your clients with the most powerful platform for legal.
            </p>
            <div className="panel-action-dock">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setModalOpen(true)}
                className="btn-modal-trigger"
              >
                Request Demo
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Form Modal Overlay */}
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
              initial={{ opacity: 0, scale: 0.95, y: 15 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 15 }} 
              className="modal-card-sheet"
            >
              <button onClick={() => setModalOpen(false)} className="modal-close-btn">
                <X className="w-5 h-5" />
              </button>

              <div className="modal-form-fields">
                <div className="modal-badge-group">
                  <Sparkles className="w-4 h-4 text-blue-600 animate-spin" />
                  <span className="modal-badge-text">Secure Access Hub</span>
                </div>
                <h3 className="modal-main-title">Request Secure Access</h3>
                <p className="modal-subtext">Enter your operational corporate coordinates below to route your testing parameters.</p>
                <div className="form-input-group">
                  <input type="email" placeholder="name@firm.com" className="form-input-text" />
                  <button onClick={() => setModalOpen(false)} className="form-submit-btn">
                    Submit Request <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}