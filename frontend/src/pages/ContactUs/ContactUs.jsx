import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Mail, Phone, MapPin, Clock, Send, Globe, MessageSquare, HelpCircle, ChevronDown, CheckCircle2, ArrowUpRight } from 'lucide-react';
import './ContactUs.css';

export default function ContactUs() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [localTime, setLocalTime] = useState('');

  // 🕒 System Master Time Tick Engine
  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
      setLocalTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const officeNodes = [
    { city: "New Delhi Core", role: "Primary Engineering Hub", details: "Aerocity Tech District, Asset 13" },
    { city: "Singapore Node", role: "Asia-Pacific Routing Cluster", details: "Marina Boulevard, Tower 3" },
    { city: "London Gate", role: "EMEA Regulatory Compliance", details: "Canary Wharf, Finance Core" }
  ];

  const faqs = [
    { q: "What is the expected initial response latency?", a: "Enterprise network queries tier-1 are picked up within 4.2 minutes by our active architecture routing engineers. Standard client pipelines settle under 2 operating hours securely." },
    { q: "How is compliance discovery data handled during submission?", a: "All outbound stream files are automatically encapsulated inside a hardware-isolated sandbox channel using dynamic TLS 1.3 cryptographic primitives safely." },
    { q: "Can we request an on-premise localized server deployment?", a: "Yes. High-throughput legal defense networks and corporate agencies can opt for private multi-tenant hybrid cloud models during setup mapping reviews." }
  ];

  return (
    <div className="premium-contact-canvas">
      
      {/* 🌌 HERO SCREEN: EYE-CATCHY RADIAL MATRIX */}
      <section className="contact-hero-banner">
        <div className="contact-hero-bg-grid" />
        <div className="contact-luxury-aurora-blend" />
        
        <div className="premium-about-container">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-center-alignment"
          >
            <div className="roadmap-micro-tag-badge center-tag">
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
              <span>COMMUNICATION MATRIX</span>
            </div>
            <h1 className="hero-main-title text-center">
              Let's craft the absolute frontier of <br />
              <span className="brand-blue-accent-text-glow">Digital Infrastructure.</span>
            </h1>
            <p className="section-sub-heading-center">
              Initialize a secure synchronous link with Litify CRM systems engineering nodes or route your data asset inquiries directly into our mainframe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 🏛️ MAIN WORKSPACE: LARGE PREMIUM DISPATCH MATRIX */}
      <section className="contact-workspace-split-section">
        <div className="premium-about-container">
          <div className="contact-premium-asymmetric-layout-grid">
            
            {/* ⬜ LARGE PREMIUM WORKSPACE FORM (768px+ Symmetrical Amplification) */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="contact-large-vibrant-form-card"
            >
              <div className="large-form-header-premium-wash">
                <h3 className="large-form-title-text">Secure Transmission Gate</h3>
                <p className="large-form-subtitle-text">Input system coordinates to dispatch real-time request packets natively.</p>
              </div>

              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <form onSubmit={(e) => { e.preventDefault(); setFormSubmitted(true); }} className="contact-large-form-stack">
                    <div className="form-large-input-dual-row">
                      <div className="form-individual-input-cell">
                        <label className="premium-form-field-label">Your Operational Name</label>
                        <input type="text" required placeholder="Julian Vance" className="premium-form-input-element" />
                      </div>
                      <div className="form-individual-input-cell">
                        <label className="premium-form-field-label">Corporate Ingestion Network Email</label>
                        <input type="email" required placeholder="vance@corporate.com" className="premium-form-input-element" />
                      </div>
                    </div>

                    <div className="form-large-input-dual-row">
                      <div className="form-individual-input-cell">
                        <label className="premium-form-field-label">Contact Node Number</label>
                        <input type="tel" placeholder="+1 (555) 000-0000" className="premium-form-input-element" />
                      </div>
                      <div className="form-individual-input-cell">
                        <label className="premium-form-field-label">Enterprise Organization Scale</label>
                        <input type="text" placeholder="e.g., Tier-1 Law Firm / Corporate Agency" className="premium-form-input-element" />
                      </div>
                    </div>

                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">System Subject Scope Coordinates</label>
                      <input type="text" required placeholder="Requesting Automated Matter Ledger Deployment Specs" className="premium-form-input-element" />
                    </div>

                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">Transmission Message Payload</label>
                      <textarea required rows={6} placeholder="Outline your architecture throughput constraints or request live practice container access code logs..." className="premium-form-textarea-element" />
                    </div>

                    <motion.button 
                      whileHover={{ scale: 1.015, y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      type="submit" 
                      className="premium-form-dispatch-btn-trigger-vibrant"
                    >
                      Dispatch Secure Encryption Link <Send className="w-4 h-4 ml-2 inline" />
                    </motion.button>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="form-transmission-success-slate-view"
                  >
                    <CheckCircle2 className="w-14 h-14 text-white animate-bounce" />
                    <h3 className="success-slate-giant-title text-white">Transmission Buffered</h3>
                    <p className="success-slate-description-p text-blue-100">Your configuration dataset has been locked onto our server arrays. An architecture supervisor will instantiate validation links momentarily.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* 🟦 RIGHT SIDE TELEMETRY ASYMMETRIC OVERVIEW INDEX */}
            <div className="contact-asymmetric-sidebar-stack-index">
              
              <motion.div 
                whileHover={{ y: -5 }}
                className="sidebar-luxury-telemetry-item-card"
              >
                <div className="sidebar-item-header-row">
                  <div className="sidebar-icon-box-vibrant"><Mail className="w-4 h-4 text-white" /></div>
                  <h4 className="sidebar-item-title-string">Core Ingestion Lane</h4>
                </div>
                <a href="mailto:secure-routing@techcrm.io" className="sidebar-action-clickable-link">secure-routing@techcrm.io</a>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="sidebar-luxury-telemetry-item-card"
              >
                <div className="sidebar-item-header-row">
                  <div className="sidebar-icon-box-vibrant"><Phone className="w-4 h-4 text-white" /></div>
                  <h4 className="sidebar-item-title-string">Corporate Telephony Grid</h4>
                </div>
                <a href="tel:+18005553020" className="sidebar-action-clickable-link">+1 (800) 555-3020 // Ext 4</a>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="sidebar-luxury-telemetry-item-card"
              >
                <div className="sidebar-item-header-row">
                  <div className="sidebar-icon-box-vibrant"><Clock className="w-4 h-4 text-white" /></div>
                  <h4 className="sidebar-item-title-string">Headquarter Network Time</h4>
                </div>
                <span className="sidebar-action-clickable-link font-mono-digits">{localTime || '00:00:00 PM'}</span>
              </motion.div>

              {/* Immutable Blockchain Verification Tracker Box */}
              <div className="sidebar-immutable-security-node-box">
                <div className="security-node-header-flex">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span className="security-node-text-string">TLS 1.3 KERNEL STATE</span>
                </div>
                <div className="security-node-footer-flex">
                  <span>METRIC_STATUS</span>
                  <span className="text-emerald-400">100% ONLINE</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 🌐 SECTION 3: DISTRIBUTED OFFICE NODES */}
      <section className="contact-global-nodes-ticker-area">
        <div className="premium-about-container">
          <div className="section-center-head-block text-center-alignment">
            <span className="section-mini-tag center-tag">PHYSICAL NODES</span>
            <h2 className="thesis-main-heading text-center">Global Infrastructure Access Centers.</h2>
          </div>

          <div className="global-office-triple-asymmetric-grid">
            {officeNodes.map((office, idx) => (
              <motion.div 
                viewport={{ once: true }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6, borderColor: '#2563eb', boxShadow: '0 30px 60px -15px rgba(37,99,235,0.08)' }}
                key={idx} 
                className="office-node-premium-glass-card"
              >
                <h4 className="office-city-title-string">{office.city}</h4>
                <span className="office-role-caption-node">{office.role}</span>
                <div className="office-card-divider-dashed" />
                <span className="office-address-detail-string">{office.details}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ❓ SECTION 4: ASYMMETRIC FAQs ACCORDION ACCENT */}
      <section className="contact-faq-accordion-section-band">
        <div className="premium-about-container">
          <div className="section-center-head-block text-center-alignment">
            <span className="section-mini-tag center-tag">SYSTEM FAQS</span>
            <h2 className="thesis-main-heading text-center">Gateway Queries & Framework Diagnostics.</h2>
          </div>

          <div className="contact-faq-central-stack-max">
            {faqs.map((faq, idx) => (
              <div key={idx} className={`faq-accordion-item-slate ${activeFaq === idx ? 'faq-item-expanded' : ''}`}>
                <button onClick={() => setActiveFaq(activeFaq === idx ? null : idx)} className="faq-accordion-header-trigger-row">
                  <h4 className="faq-question-title-text">{faq.q}</h4>
                  <ChevronDown className={`faq-accordion-chevron-icon-arrow ${activeFaq === idx ? 'chevron-rotate-matrix' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="faq-accordion-body-overflow-wrapper"
                    >
                      <p className="faq-answer-body-description-text">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}