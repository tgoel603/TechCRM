import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useAnimation 
} from 'framer-motion';
import { 
  Shield, Mail, Phone, MapPin, Clock, Send, Globe, MessageSquare, 
  HelpCircle, ChevronDown, CheckCircle2, ArrowUpRight, Zap, 
  Users, FileText, Lock, ChevronLeft, ChevronRight 
} from 'lucide-react';
import './ContactUs.css';

export default function ContactUs() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const carouselControls = useAnimation();
  const carouselRef = useRef(null);

const scrollCarousel = (offset) => {
  if (carouselRef.current) {
    carouselRef.current.scrollLeft += offset;
  }
};
  useEffect(() => {
  const autoScroll = setInterval(() => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      // If at the end, scroll back to start, else scroll right
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        carouselRef.current.scrollBy({ left: 360, behavior: 'smooth' });
      }
    }
  }, 1000); // 1seconds auto-move interval
  return () => clearInterval(autoScroll);
}, []);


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
  {/* The Background Image Container */}
  <div className="contact-hero-bg-overlay" />
  
  <div className="premium-about-container">
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center-alignment"
    >
      <div className="roadmap-micro-tag-badge center-tag mb-4">
        <span>COMMUNICATION MATRIX</span>
      </div>
      <h1 className="hero-main-title text-center">
        Let's craft the absolute frontier of <br />
        <span className="brand-blue-accent-text-glow">Digital Infrastructure.</span>
      </h1>
      <p className="section-sub-heading-center">
        Initialize a secure synchronous link with Litify CRM systems engineering nodes.
      </p>
    </motion.div>
  </div>
</section>

      {/* 🏛️ MAIN WORKSPACE: LARGE PREMIUM DISPATCH MATRIX */}
<section className="contact-workspace-split-section py-20 bg-slate-50/50">
  <div className="premium-about-container">
    <div className="contact-premium-asymmetric-layout-grid flex flex-col lg:flex-row gap-12">
      
      {/* ⬜ FORM SECTION */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="flex-1 bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-blue-950/5 border border-slate-100"
      >
        <div className="mb-10">
          <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Secure Transmission Gate</h3>
          <p className="text-slate-500 mt-2">Route your architectural requirements directly into the main node.</p>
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

            {/* 🟦 UPGRADED TELEMETRY SIDEBAR */}
      <div className="w-full lg:w-[380px] flex flex-col gap-6">
        {[
          { icon: Mail, label: "Core Ingestion", val: "secure-routing@techcrm.io" },
          { icon: Phone, label: "Telephony Grid", val: "+1 (800) 555-3020" },
          { icon: Clock, label: "System Time", val: localTime }
        ].map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02, x: 5 }}
            className="group relative overflow-hidden bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-400 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <item.icon className="w-16 h-16" />
            </div>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">{item.label}</p>
            <h4 className="font-semibold text-slate-800 text-lg">{item.val}</h4>
          </motion.div>
        ))}

           {/* Live Status Card */}
        <div className="relative p-6 rounded-2xl bg-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="flex justify-between items-center relative z-10">
            <span className="text-xs font-mono opacity-70">NODE STATUS</span>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 text-xs font-bold">100% ONLINE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  {/* 🌐 SECTION 3: DISTRIBUTED OFFICE NODES - COMPACT VERSION */}
<section className="py-14 bg-gradient-to-br from-[#1e40af] via-[#2563eb] to-[#3b82f6] relative overflow-hidden">
  <div className="premium-about-container relative">
    <div className="text-center mb-8"> {/* Margin 16 se ghatakar 8 kiya */}
      <span className="px-4 py-1.5 rounded-full bg-white/10 text-white font-bold text-[10px] tracking-[0.2em] uppercase border border-white/20">Global Network</span>
      <h2 className="text-3xl md:text-4xl font-black text-white mt-4">Global Infrastructure Access Centers</h2> {/* Heading size thoda chota kiya */}
    </div>

    <div className="relative group max-w-5xl mx-auto">
      {/* Manual Navigation Arrows */}
      <button 
        onClick={() => carouselRef.current.scrollBy({ left: -310, behavior: 'smooth' })}
        className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-lg rounded-full text-white hover:bg-white hover:text-blue-600 transition-all shadow-xl"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={() => carouselRef.current.scrollBy({ left: 310, behavior: 'smooth' })}
        className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 backdrop-blur-lg rounded-full text-white hover:bg-white hover:text-blue-600 transition-all shadow-xl"
      >
        <ChevronRight size={20} />
      </button>

      {/* Scrollable Track */}
      <div ref={carouselRef} className="flex gap-5 overflow-x-auto scrollbar-hide px-2 py-3"> {/* Gap aur Padding tight kiya */}
        {[...officeNodes, ...officeNodes, ...officeNodes].map((node, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -6 }}
            className="w-[290px] flex-shrink-0 rounded-2xl bg-white text-slate-900 shadow-xl overflow-hidden flex flex-col"
          >
            {/* Image Header */}
            <div className="h-36 w-full relative overflow-hidden"> {/* Image ki height 48 se 36 ki */}
              <img 
                src={i % 2 === 0 
                  ? "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                  : "https://images.unsplash.com/photo-1577720692425-d738f5b49b7c?auto=format&fit=crop&w=800&q=80"
                } 
                alt="Infrastructure" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply" />
            </div>

            {/* Card Content */}
            <div className="p-5 flex flex-col flex-grow text-left"> {/* Inner padding 8 se 5 ki */}
              <h4 className="text-xl font-black mb-1 tracking-tight">{node.city}</h4>
              <span className="text-blue-600 text-[11px] font-bold uppercase tracking-wider">{node.role}</span>
              <p className="text-slate-600 text-xs mt-2.5 leading-relaxed flex-grow">{node.details}</p>
              <button className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mt-5 hover:text-blue-600 transition-colors">
                View Access Point <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>
     {/* ❓ SECTION 4: PREMIUM SPLIT-LAYOUT FAQ */}
<section className="py-24 bg-white border-t border-slate-100">
  <div className="premium-about-container">
    <div className="grid lg:grid-cols-12 gap-16">
      
      {/* Left Header - Sticky on Desktop */}
      <div className="lg:col-span-4">
        <div className="sticky top-24">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 font-bold text-[10px] tracking-[0.2em] uppercase border border-blue-100">
            System FAQs
          </span>
          <h2 className="text-4xl font-black text-slate-900 mt-6 leading-tight">
            Gateway Queries &<br />
            <span className="text-blue-600">Framework Diagnostics.</span>
          </h2>
          <p className="text-slate-500 mt-6 leading-relaxed">
            Technical answers for architecture engineers and legal operations leads. Need more support? 
            <a href="#" className="text-blue-600 font-bold ml-1 hover:underline">Connect with a node engineer.</a>
          </p>
        </div>
      </div>

      {/* Right Accordion Panel */}
      <div className="lg:col-span-8 space-y-4">
        {faqs.map((faq, idx) => (
          <motion.div 
            key={idx}
            className={`group rounded-3xl border transition-all duration-300 ${
              activeFaq === idx 
                ? 'bg-white shadow-[0_20px_50px_-10px_rgba(37,99,235,0.15)] border-blue-200' 
                : 'bg-slate-50 border-transparent hover:bg-slate-100'
            }`}
          >
            <button 
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              className="w-full flex items-center justify-between p-8 text-left"
            >
              <h4 className={`text-lg font-bold transition-colors ${activeFaq === idx ? 'text-blue-700' : 'text-slate-900'}`}>
                {faq.q}
              </h4>
              <div className={`flex-shrink-0 ml-4 p-2 rounded-full transition-all ${activeFaq === idx ? 'bg-blue-600 text-white rotate-180' : 'bg-slate-200 text-slate-600'}`}>
                <ChevronDown size={18} />
              </div>
            </button>
            
            <AnimatePresence>
              {activeFaq === idx && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-8"
                >
                  <p className="text-slate-600 leading-relaxed border-t border-slate-100 pt-6">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

    </div>
  );
}