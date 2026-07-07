import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, Clock, Send, CheckCircle2, ArrowUpRight, ChevronDown,
  MessageCircle, CalendarDays, Bot, Building2, X, User, Sparkles, Loader2
} from 'lucide-react';

import API from "../../api/api";
import toast from "react-hot-toast";
import './ContactUs.css';

/* ---------- Friendly, keyword-based assistant replies ---------- */
function getAssistantReply(userText) {
  const t = userText.toLowerCase();
  if (t.includes('price') || t.includes('cost') || t.includes('plan')) {
    return "Our Starter plan starts at ₹999/month, Professional is ₹2999/month, and Enterprise pricing is customised for larger teams. Want a full walkthrough? Try 'Book a Demo' above!";
  }
  if (t.includes('demo')) {
    return "Great choice! Click 'Book a Demo' above and pick whichever date and time works best for you.";
  }
  if (t.includes('case')) {
    return "Our Case Management module tracks the court, judge, stage, and a complete timeline for every matter — from filing all the way to judgement.";
  }
  if (t.includes('ai')) {
    return "Our AI Legal Assistant can help draft notices, review documents for missing clauses, and summarise case files. It's meant to support your work, not replace professional legal advice.";
  }
  if (t.includes('whatsapp')) {
    return "You can also message us directly on WhatsApp using the card above — usually the fastest way to reach us!";
  }
  if (t.includes('esign') || t.includes('sign')) {
    return "Yes! Our eSign feature supports signatures from clients, lawyers, and witnesses, all linked directly to your document vault.";
  }
  if (t.includes('hi') || t.includes('hello') || t.includes('hey')) {
    return "Hello! 😊 How can I help you with your legal practice today?";
  }
  return "Thanks for your message! One of our team members will follow up shortly. In the meantime, feel free to ask about pricing, features, or book a demo above.";
}

export default function ContactUs() {
  /* ---------- Form State ---------- */
  const [contactForm, setContactForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  /* ---------- Loading and Status States ---------- */
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const [activeFaq, setActiveFaq] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [isOnline, setIsOnline] = useState(true);

  /* ---------- Live Chat state ---------- */
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Hi there! 👋 I'm the ASL LegalTech assistant. Ask me about our features, pricing, or book a free demo — happy to help." }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBodyRef = useRef(null);

  /* ---------- Demo Booking state ---------- */
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({
    name: '', email: '', phone: '', role: 'Individual Advocate',
    date: '', time: '10:00 AM - 11:00 AM',
  });

  const todayStr = new Date().toISOString().split('T')[0];

  const whatsappNumber = '918810277348';
  const whatsappMessage = encodeURIComponent("Hi ASL LegalTech CRM team, I'd like to know more about your platform.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const supportEmail = 'contact@appsitelabs.com';
  const supportPhone = '+91 8810277348';

  // Live IST clock + business-hours online status (9 AM – 8 PM IST)
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const hourIST = parseInt(
        new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }).format(now),
        10
      );
      const timeIST = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
      }).format(now);
      setLocalTime(timeIST);
      setIsOnline(hourIST >= 9 && hourIST < 20);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-scroll chat to latest message
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [chatMessages, isTyping, chatOpen]);

  /* ---------- Event Handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await API.post("/contact", {
        ...contactForm,
        form_type: "contact"
      });
      toast.success(res.data.message);
      setFormSubmitted(true);
      setContactForm({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    }
    catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Something went wrong."
      );
    }
    finally {
      setLoading(false);
    }
  };

  const closeDemoModal = () => {
    setDemoOpen(false);
    setTimeout(() => {
      setDemoSubmitted(false);
      setDemoForm({ name: '', email: '', phone: '', role: 'Individual Advocate', date: '', time: '10:00 AM - 11:00 AM' });
    }, 400);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key !== 'Escape') return;
      setChatOpen(false);
      if (demoOpen) closeDemoModal();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [demoOpen]);

  const handleSendChat = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatMessages((prev) => [...prev, { sender: 'user', text }]);
    setChatInput('');
    setIsTyping(true);
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { sender: 'bot', text: getAssistantReply(text) }]);
      setIsTyping(false);
    }, 900 + Math.random() * 500);
  };

  const handleDemoChange = (e) => {
    const { name, value } = e.target;
    setDemoForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDemoSubmit = async (e) => {
   e.preventDefault();

   try{
      setDemoLoading(true);

      const res = await API.post("/demo-booking",demoForm);

      toast.success(res.data.message);

      setDemoSubmitted(true);

   }catch(err){

      toast.error(err.response?.data?.message || "Something went wrong")

   }finally{

      setDemoLoading(false)

   }
}

  const scrollToForm = (e) => {
    e.preventDefault();
    document.getElementById('send-message')?.scrollIntoView({ behavior: 'smooth' });
  };

  const faqs = [
    {
      q: "How quickly can I expect a reply?",
      a: "Live chat and WhatsApp messages are usually answered within a few minutes during business hours (9 AM – 8 PM IST). Messages sent through the contact form or email get a response within 24 hours."
    },
    {
      q: "Is my case data and documents kept secure?",
      a: "Yes. All documents and communication are encrypted, and we never share your data with third parties. You can read more in our Privacy Policy."
    },
    {
      q: "Can I see the platform before signing up?",
      a: "Absolutely — use 'Book a Demo' above to schedule a free, no-obligation walkthrough at a time that works for you."
    },
    {
      q: "Do you support law firms with multiple offices or teams?",
      a: "Yes. Our Professional and Enterprise plans include branch management, team roles, and permission-based access for firms of any size."
    },
  ];

  return (
    <div className="premium-contact-canvas">

      {/* Hero Section */}
      <section className="contact-hero-banner">
        <div className="contact-hero-bg-overlay" />
        <div className="contact-hero-bg-grid" />
        <div className="premium-about-container">
          <div className="text-center-alignment">
            <span className="pill-tag-blue">
              <span className="glow-dot" />
              Communication Matrix
            </span>
            <h1 className="hero-main-title" style={{ marginTop: '1rem' }}>
              Let's craft the frontier of<br />
              <span className="brand-blue-accent-text-glow">Digital Infrastructure.</span>
            </h1>
            <p className="section-sub-heading-center">
              Initialize a secure link with TechCRM systems engineering nodes.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Connect Grid */}
      <section className="qc-section">
        <div className="premium-about-container">
          <motion.div
            className="qc-header"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="qc-pill">
              <span className="qc-pill-dot" />
              Get In Touch
            </span>
            <h2>However You'd Like to Reach Us</h2>
            <p>Choose whichever option works best for you — we're ready to help.</p>
          </motion.div>

          <div className="qc-grid">
            {/* Live Chat Card */}
            <motion.button
              type="button"
              className="qc-card"
              onClick={() => setChatOpen(true)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="qc-icon-ring qc-icon-violet">
                <MessageCircle size={24} />
              </div>
              <h3>Live Chat</h3>
              <p>Chat with our support team in real time — most questions answered in under 2 minutes.</p>
              <span className={`qc-status ${isOnline ? 'qc-status-on' : 'qc-status-off'}`}>
                <span className="qc-status-dot" />
                {isOnline ? 'Online now' : 'Back online at 9 AM IST'}
              </span>
              <span className="qc-arrow"><ArrowUpRight size={16} /></span>
            </motion.button>

            {/* Book a Demo Card */}
            <motion.button
              type="button"
              className="qc-card qc-card-featured"
              onClick={() => setDemoOpen(true)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="qc-featured-badge">
                <Sparkles size={12} /> RECOMMENDED
              </div>
              <div className="qc-icon-ring qc-icon-white">
                <CalendarDays size={24} />
              </div>
              <h3>Book a Free Demo</h3>
              <p>See the platform in action — a free, no-obligation 20-minute walkthrough with our team.</p>
              <span className="qc-status qc-status-featured">
                <span className="qc-status-dot" /> Pick your slot
              </span>
              <span className="qc-arrow"><ArrowUpRight size={16} /></span>
            </motion.button>

            {/* WhatsApp Card */}
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="qc-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="qc-icon-ring qc-icon-green">
                <Phone size={22} />
              </div>
              <h3>WhatsApp</h3>
              <p>Prefer WhatsApp? Send us a message and we'll reply as soon as we can.</p>
              <span className="qc-status qc-status-green">
                <span className="qc-status-dot" /> Opens WhatsApp
              </span>
              <span className="qc-arrow"><ArrowUpRight size={16} /></span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Main Workspace Frame (Form + Meta Sidebar) */}
      <section className="contact-workspace-split-section" id="send-message">
        <div className="premium-about-container">
          <div className="contact-premium-asymmetric-layout-grid">

            {/* Form Box */}
            <div className="contact-form-card">
              <h3>Send Us a Message</h3>
              <p>Fill in your details below and our team will get back to you shortly.</p>

              {!formSubmitted ? (
                <form
                  onSubmit={handleContactSubmit}
                  className="contact-large-form-stack"
                >
                  <div className="form-large-input-dual-row">
                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">Full Name</label>
                      <input 
                        type="text" 
                        name="full_name"
                        value={contactForm.full_name}
                        onChange={handleChange}
                        required 
                        placeholder="e.g. Ravi Sharma" 
                        className="premium-form-input-element" 
                      />
                    </div>
                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">Work Email</label>
                      <input 
                        type="email" 
                        name="email"
                        value={contactForm.email}
                        onChange={handleChange}
                        required 
                        placeholder="you@lawfirm.com" 
                        className="premium-form-input-element" 
                      />
                    </div>
                  </div>

                  <div className="form-large-input-dual-row">
                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={contactForm.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210" 
                        className="premium-form-input-element" 
                      />
                    </div>
                    <div className="form-individual-input-cell">
                      <label className="premium-form-field-label">Organisation / Firm Name (Optional)</label>
                      <input 
                        type="text" 
                        name="company"
                        value={contactForm.company}
                        onChange={handleChange}
                        placeholder="e.g. Sharma & Associates" 
                        className="premium-form-input-element" 
                      />
                    </div>
                  </div>

                  <div className="form-individual-input-cell">
                    <label className="premium-form-field-label">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleChange}
                      required 
                      placeholder="How can we help?" 
                      className="premium-form-input-element" 
                    />
                  </div>

                  <div className="form-individual-input-cell">
                    <label className="premium-form-field-label">Message</label>
                    <textarea 
                      name="message"
                      value={contactForm.message}
                      onChange={handleChange}
                      required 
                      rows={6} 
                      placeholder="Tell us a bit about your practice and what you're looking for..." 
                      className="premium-form-textarea-element" 
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="premium-form-dispatch-btn-trigger-vibrant"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="spin"/>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18}/>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="form-transmission-success-slate-view" style={{ marginTop: '2rem' }}>
                  <CheckCircle2 size={52} color="#ffffff" />
                  <p className="success-slate-giant-title">Message Sent!</p>
                  <p className="success-slate-description-p">
                    Thanks for reaching out — our team will get back to you within 24 hours.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="contact-sidebar-stack">
              <motion.div
                className="contact-sidebar-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div className="card-icon-bg"><Mail size={52} /></div>
                <p className="card-label">Email Us</p>
                <p className="card-value">{supportEmail}</p>
              </motion.div>

              <motion.div
                className="contact-sidebar-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 }}
              >
                <div className="card-icon-bg"><Phone size={52} /></div>
                <p className="card-label">Call Us</p>
                <p className="card-value">{supportPhone}</p>
              </motion.div>

              {/* Support availability */}
              <motion.div
                className="availability-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.16 }}
              >
                <div className="availability-top-row">
                  <span className="availability-label">Support Availability</span>
                  <div className={`availability-badge ${isOnline ? 'availability-badge-on' : 'availability-badge-off'}`}>
                    <span className="availability-dot" />
                    {isOnline ? "We're online" : "We're offline"}
                  </div>
                </div>
                <p className="availability-text">
                  {isOnline
                    ? 'Average reply time is under 10 minutes right now.'
                    : "We'll get back to you first thing at 9:00 AM IST."}
                </p>
                <div className="availability-clock">
                  <Clock size={13} /> Current time — {localTime} IST
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="faq-section-light">
        <div className="premium-about-container">
          <div className="faq-grid">

            {/* Left sticky header */}
            <div className="faq-left-sticky">
              <span className="section-pill-light">Have Questions?</span>
              <h2>
                Frequently Asked<br />
                <span className="faq-title-accent">Questions.</span>
              </h2>
              <p className="faq-desc">
                Can't find what you're looking for?{' '}
                <a href="#send-message" className="faq-link" onClick={scrollToForm}>Send us a message</a> and we'll help you out.
              </p>
            </div>

            {/* Accordion */}
            <div className="faq-accordion-list">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  className={`faq-accordion-item ${activeFaq === i ? 'open' : ''}`}
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <div className="faq-accordion-header">
                    <span className="faq-question-text">{faq.q}</span>
                    <div className="faq-chevron-btn">
                      <ChevronDown size={16} />
                    </div>
                  </div>
                  {activeFaq === i && (
                    <div className="faq-answer-body">{faq.a}</div>
                  )}
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      {!chatOpen && !demoOpen && (
        <div className="floating-stack">
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn floating-btn-whatsapp"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Chat on WhatsApp"
          >
            <span className="floating-ping" />
            <Phone size={22} />
          </motion.a>

          <motion.button
            type="button"
            className="floating-btn floating-btn-chat"
            onClick={() => setChatOpen(true)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Open live chat"
          >
            <MessageCircle size={22} />
          </motion.button>
        </div>
      )}

      {/* Live Chat Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            className="chat-panel"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <div className="chat-panel-header">
              <div className="chat-panel-avatar">
                <Bot size={20} />
              </div>
              <div className="chat-panel-title">
                <h4>ASL Legal Assistant</h4>
                <span className="chat-panel-status"><span className="chat-status-dot" /> Online</span>
              </div>
              <button className="chat-panel-close" onClick={() => setChatOpen(false)} aria-label="Close chat">
                <X size={18} />
              </button>
            </div>

            <div className="chat-panel-body" ref={chatBodyRef}>
              {chatMessages.map((msg, i) => (
                <div key={i} className={`chat-bubble-row ${msg.sender === 'user' ? 'chat-row-user' : 'chat-row-bot'}`}>
                  <div className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="chat-bubble-row chat-row-bot">
                  <div className="chat-bubble chat-bubble-bot chat-typing-indicator">
                    <span className="chat-typing-dot" />
                    <span className="chat-typing-dot" />
                    <span className="chat-typing-dot" />
                  </div>
                </div>
              )}
            </div>

            <form className="chat-panel-input-row" onSubmit={handleSendChat}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your question..."
                className="chat-input-field"
              />
              <button type="submit" className="chat-send-btn" aria-label="Send message">
                <Send size={16} />
              </button>
            </form>
            <p className="chat-disclaimer">Informational only — not a substitute for legal advice.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Demo Booking Modal Sheet */}
      <AnimatePresence>
        {demoOpen && (
          <motion.div
            className="demo-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDemoModal}
          >
            <motion.div
              className="demo-modal-sheet"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            >
              <button className="demo-modal-close" onClick={closeDemoModal} aria-label="Close">
                <X size={18} />
              </button>

              {!demoSubmitted ? (
                <React.Fragment>
                  <div className="demo-modal-header">
                    <div className="demo-modal-icon"><CalendarDays size={22} /></div>
                    <h3>Book Your Free Demo</h3>
                    <p>20 minutes, tailored to how you practice law.</p>
                  </div>

                  <form className="demo-form-stack" onSubmit={handleDemoSubmit}>
                    <div className="demo-form-row">
                      <div className="demo-form-cell">
                        <label>Full Name</label>
                        <div className="demo-input-wrap">
                          <User size={15} className="demo-input-icon" />
                          <input type="text" name="name" required value={demoForm.name} onChange={handleDemoChange} placeholder="Your full name" />
                        </div>
                      </div>
                      <div className="demo-form-cell">
                        <label>Work Email</label>
                        <div className="demo-input-wrap">
                          <Mail size={15} className="demo-input-icon" />
                          <input type="email" name="email" required value={demoForm.email} onChange={handleDemoChange} placeholder="you@firm.com" />
                        </div>
                      </div>
                    </div>

                    <div className="demo-form-row">
                      <div className="demo-form-cell">
                        <label>Phone Number</label>
                        <div className="demo-input-wrap">
                          <Phone size={15} className="demo-input-icon" />
                          <input type="tel" name="phone" required value={demoForm.phone} onChange={handleDemoChange} placeholder="+91 98765 43210" />
                        </div>
                      </div>
                      <div className="demo-form-cell">
                        <label>I am a...</label>
                        <div className="demo-input-wrap">
                          <Building2 size={15} className="demo-input-icon" />
                          <select name="role" value={demoForm.role} onChange={handleDemoChange}>
                            <option>Individual Advocate</option>
                            <option>Law Firm</option>
                            <option>Corporate Legal Team</option>
                            <option>Legal Consultant</option>
                            <option>Government Panel</option>
                            <option>Legal Startup</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="demo-form-row">
                      <div className="demo-form-cell">
                        <label>Preferred Date</label>
                        <div className="demo-input-wrap">
                          <CalendarDays size={15} className="demo-input-icon" />
                          <input type="date" name="date" required min={todayStr} value={demoForm.date} onChange={handleDemoChange} />
                        </div>
                      </div>
                      <div className="demo-form-cell">
                        <label>Preferred Time Slot</label>
                        <div className="demo-input-wrap">
                          <Clock size={15} className="demo-input-icon" />
                          <select name="time" value={demoForm.time} onChange={handleDemoChange}>
                            <option>10:00 AM - 11:00 AM</option>
                            <option>12:00 PM - 1:00 PM</option>
                            <option>3:00 PM - 4:00 PM</option>
                            <option>5:00 PM - 6:00 PM</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <button
  type="submit"
  className="demo-submit-btn"
  disabled={demoLoading}
>
  {demoLoading ? (
    <>
      <Loader2 size={18} className="spin" />
      Booking...
    </>
  ) : (
    <>
      Confirm Booking
      <ArrowUpRight size={16}/>
    </>
  )}
</button>
                  </form>
                </React.Fragment>
              ) : (
                <div className="demo-success-view">
                  <CheckCircle2 size={48} />
                  <h3>Demo Booked!</h3>
                  <p>
                    We've scheduled your walkthrough for <strong>{demoForm.date}</strong> at{' '}
                    <strong>{demoForm.time}</strong>. A confirmation has been noted for {demoForm.email}.
                  </p>
                  <button className="demo-success-close-btn" onClick={closeDemoModal}>
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}