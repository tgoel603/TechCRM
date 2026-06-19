import { useState, useEffect, useRef } from 'react';
import { Layers, FileText, CheckCircle, ArrowRight, Zap, Scale, Clock, Wallet, Terminal, Network, UserCheck, ShieldCheck, Database, Cpu, Activity, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Features.css';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);
  const autoPlayRef = useRef(null);

  const pillars = [
    {
      icon: <ShieldCheck className="pillar-icon text-blue-600" />,
      title: "Cryptographic Integrity",
      desc: "End-to-end data validation protocols secure ledger compliance frameworks natively."
    },
    {
      icon: <Cpu className="pillar-icon text-indigo-600" />,
      title: "Asynchronous Validation",
      desc: "Distributed sub-millisecond conflict scans process records without operational lag."
    },
    {
      icon: <Database className="pillar-icon text-cyan-600" />,
      title: "Autonomic Scale",
      desc: "Multi-tenant system databases allocate bandwidth structures dynamically on demand."
    },
    {
      icon: <Activity className="pillar-icon text-emerald-600" />,
      title: "Audit-Ready Nodes",
      desc: "Real-time state logs ensure instant metadata verification chains remain immutable."
    }
  ];

  const segments = [
    { 
      title: 'Intake Management', 
      tagline: 'Standardize client onboarding channels.', 
      desc: 'Convert structural lookups automatically with dynamic questionnaire forms that pass clearance logs directly into active databases.',
      icon: <Scale className="tab-embed-icon" />,
      bullets: ['Automated milestone checking metrics', 'Seamless customer data mapping'],
      mockType: 'form',
      themeColor: 'from-emerald-500 to-teal-600',
      glowColor: 'rgba(16, 185, 129, 0.15)'
    },
    { 
      title: 'Matter Management', 
      tagline: 'Centralized matter intelligence tracks.', 
      desc: 'Maintain a single pane of glass workflow for litigation life cycles, compliance frameworks, and cross-entity file connections.',
      icon: <Layers className="tab-embed-icon" />,
      bullets: ['Predictive phase progression gauges', 'Asynchronous timeline logging updates'],
      mockType: 'timeline',
      themeColor: 'from-blue-600 to-indigo-600',
      glowColor: 'rgba(37, 99, 235, 0.15)'
    },
    { 
      title: 'Document AI', 
      tagline: 'Asynchronous template logic assembly.', 
      desc: 'Draft structural complex agreements seamlessly, compile conditional attachments, and manage verification protocols instantly.',
      icon: <FileText className="tab-embed-icon" />,
      bullets: ['Native digital signature token arrays', 'Conditional clauses clause generator'],
      mockType: 'docs',
      themeColor: 'from-purple-600 to-pink-600',
      glowColor: 'rgba(147, 51, 234, 0.15)'
    },
    { 
      title: 'Time & Invoicing', 
      tagline: 'Precision ledger performance arrays.', 
      desc: 'Transform operational minutes into automated ledger files directly matching target parameters without invoicing friction.',
      icon: <Clock className="tab-embed-icon" />,
      bullets: ['LEDES standard file output loops', 'Dynamic tiered rate allocation rules'],
      mockType: 'chart',
      themeColor: 'from-amber-500 to-orange-600',
      glowColor: 'rgba(245, 158, 11, 0.15)'
    },
    { 
      title: 'Spend Analytics', 
      tagline: 'Enterprise margin defense systems.', 
      desc: 'Track third-party legal retainers, validate automated cap triggers, and eliminate processing waste natively.',
      icon: <Wallet className="tab-embed-icon" />,
      bullets: ['Vendor rate threshold monitors', 'Predictive exposure allocation layers'],
      mockType: 'metrics',
      themeColor: 'from-cyan-500 to-blue-600',
      glowColor: 'rgba(6, 182, 212, 0.15)'
    }
  ];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveTab((prevTab) => (prevTab + 1) % segments.length);
    }, 5500);

    autoPlayRef.current = intervalId;

    return () => clearInterval(intervalId);
  }, [activeTab, segments.length]);

  const handleTabClick = (idx) => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    setActiveTab(idx);
  };

  return (
    <div className="features-wrapper">
      
      {/* 🔥 ULTRA-PREMIUM ANIMATED EXECUTIVE "MISSION BLUEPRINT" SECTION */}
<section className="mission-blueprint-section">
  <div className="blueprint-mesh-pattern" />
  <div className="blueprint-ambient-glow-node" />
  
  <div className="blueprint-container">
    <div className="blueprint-split-grid">
      
      {/* Left Column: Core Thesis Statement with Motion Viewport Entries */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="blueprint-thesis-block"
      >
        <div className="blueprint-mini-tag-animated">
          <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
          <span>Architectural Philosophy</span>
        </div>
        
        <h2 className="blueprint-statement-text">
          We believe high-volume litigation should scale without{" "}
          <span className="premium-gradient-text-glow font-serif-premium italic">
            structural latency
          </span>.
        </h2>
        
        <p className="blueprint-sub-statement">
          Legacy systems serve as static filing drawers. Our framework turns operations into an active network graph layer that anticipates compliance, scaling, and file distributions natively.
        </p>
      </motion.div>

      {/* Right Column: 2x2 Clean Minimal Grid Engineering Pillars with Staggered Hover Cards */}
      <motion.div 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
          }
        }}
        className="blueprint-pillars-grid"
      >
        {pillars.map((pillar, pIdx) => (
          <motion.div 
            key={pIdx}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.98 },
              show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22 } }
            }}
            whileHover={{ 
              y: -6, 
              scale: 1.02,
              borderColor: "rgba(37, 99, 235, 0.4)",
              boxShadow: "0 25px 50px -12px rgba(37, 99, 235, 0.08)"
            }}
            className="pillar-minimal-card-premium group"
          >
            {/* Dynamic Card Internal Border Glow Trail effect */}
            <div className="card-hover-border-trail" />
            
            <div className="pillar-header-row">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="pillar-icon-box-premium"
              >
                {pillar.icon}
              </motion.div>
              <h4 className="pillar-title-text-premium">{pillar.title}</h4>
            </div>
            <p className="pillar-desc-text-premium">{pillar.desc}</p>
          </motion.div>
        ))}
      </motion.div>

    </div>
  </div>
</section>

      {/* Main Core Features Tab Section (Exactly matching previous untouched setup) */}
      <section className="core-features-deck">
        <div className="deck-container">
          <div className="deck-header-text">
            <span className="pill-tag-blue">Core Insights</span>
            <h3 className="deck-main-title">
              Designed for performance, <br />built for what <span className="font-serif-premium italic title-accent-serif">matters</span>.
            </h3>
          </div>

          {/* Upgraded High-Contrast Navigation Track */}
          <div className="features-tab-bar-scroller">
            <div className="features-tab-bar">
              {segments.map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleTabClick(idx)}
                  className={`tab-btn-pill ${activeTab === idx ? 'tab-active' : 'tab-inactive'}`}
                  style={{ '--active-accent': activeTab === idx ? 'rgba(37,99,235,0.05)' : 'transparent' }}
                >
                  <div className={`tab-icon-frame ${activeTab === idx ? 'text-blue-600' : 'text-slate-400'}`}>
                    {item.icon}
                  </div>
                  <span className="tab-title-string">{item.title}</span>
                  
                  {activeTab === idx && (
                    <motion.div 
                      className={`tab-progress-line bg-gradient-to-r ${item.themeColor}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5.5, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Active Dynamic Interface Showcase Area */}
          <div className="active-card-frame" style={{ '--dynamic-glow': segments[activeTab].glowColor }}>
            <div className="card-frame-grid">
              
              {/* Left Column: Descriptive Text Parameters */}
              <div className="card-text-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="space-y-6"
                  >
                    <span className="panel-tagline-text uppercase tracking-widest text-[11px] font-extrabold text-blue-600">{segments[activeTab].tagline}</span>
                    <h4 className="panel-main-title text-3xl font-black text-slate-900 tracking-tight">{segments[activeTab].title}</h4>
                    <p className="panel-desc-para text-slate-600 text-[15px] leading-relaxed font-medium">{segments[activeTab].desc}</p>
                    
                    <ul className="panel-bullet-list space-y-3.5 pt-2">
                      {segments[activeTab].bullets.map((b, bIdx) => (
                        <motion.li 
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: bIdx * 0.12 }}
                          key={bIdx} 
                          className="bullet-item flex items-center gap-3 text-sm font-bold text-slate-800"
                        >
                          <CheckCircle className="bullet-check-icon w-5 h-5 text-emerald-500 shrink-0" />
                          <span>{b}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Column: Upgraded Colorful Live Graphical Sandbox */}
              <div className="card-media-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.97, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="media-frame-container"
                  >
                    <div className="dashboard-mock-window">
                      <div className="mock-window-header">
                        <div className="mock-dots">
                          <span className="dot bg-red-400" />
                          <span className="dot bg-amber-400" />
                          <span className="dot bg-emerald-400" />
                        </div>
                        <div className="mock-search-bar">techcrm://network-node/{segments[activeTab].title.toLowerCase().replace(" ", "-")}</div>
                      </div>

                      <div className="mock-window-body">
                        
                        {/* Intake Management: Active form interface */}
                        {segments[activeTab].mockType === 'form' && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 text-left w-full">
                            <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                              <UserCheck className="w-5 h-5 text-emerald-600" />
                              <div>
                                <span className="text-xs font-black text-slate-800 block">Lead Validation Target Locked</span>
                                <span className="text-[10px] text-emerald-700 font-semibold">Dynamic questionnaires validated securely</span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="h-10 bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] font-bold text-slate-400">Client: A. Ramirez</div>
                              <div className="h-10 bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] font-bold text-slate-400">Class Action Type</div>
                            </div>
                            <div className="h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-md">Execute Ingestion Sequence</div>
                          </motion.div>
                        )}

                        {/* Matter Management: Live pipeline discovery track */}
                        {segments[activeTab].mockType === 'timeline' && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 relative py-2 w-full text-left">
                            <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-blue-100" />
                            {[
                              { label: 'Ingestion Parsing Layer', active: true, desc: 'Structured matrix conversion logs verified' },
                              { label: 'Conflict Verification Array', active: true, desc: '0 matching entities located across active nodes' },
                              { label: 'Matter Node Generation', active: false, desc: 'Awaiting deployment execution signatures' }
                            ].map((step, i) => (
                              <div key={i} className="flex items-start gap-4 pl-4 relative">
                                <div className={`w-4 h-4 rounded-full mt-1.5 z-10 ring-4 ${step.active ? 'bg-blue-600 ring-blue-100' : 'bg-slate-200 ring-slate-100'}`} />
                                <div className="bg-slate-50 rounded-xl flex-1 p-3 border border-slate-100/70 shadow-2xs">
                                  <h5 className="text-xs font-black text-slate-800">{step.label}</h5>
                                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">{step.desc}</p>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {/* Document AI: Micro-clause framework */}
                        {segments[activeTab].mockType === 'docs' && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3.5 text-left w-full">
                            <div className="border border-purple-100 bg-purple-50/40 p-3.5 rounded-xl space-y-2">
                              <div className="h-3 bg-purple-200 rounded w-1/3" />
                              <div className="h-2.5 bg-slate-200 rounded w-5/6" />
                              <div className="h-2.5 bg-slate-100 rounded w-2/3" />
                            </div>
                            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-3.5 flex items-center justify-between text-purple-900 font-bold text-xs shadow-2xs">
                              <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-600 animate-ping" />
                                Custom Retainer Vault Sync Complete
                              </span>
                              <span className="bg-purple-600 text-white px-2 py-0.5 rounded-md text-[9px] uppercase tracking-wider font-black">Verified</span>
                            </div>
                          </motion.div>
                        )}

                        {/* Time & Invoicing: Real-time ledger graph charts */}
                        {segments[activeTab].mockType === 'chart' && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full">
                            <div className="flex items-end gap-3.5 h-28 justify-around px-4 border-b border-slate-100 pb-2">
                              <motion.div initial={{ height: 0 }} animate={{ height: '40%' }} className="w-9 bg-slate-100 rounded-t-lg" />
                              <motion.div initial={{ height: 0 }} animate={{ height: '70%' }} className="w-9 bg-slate-100 rounded-t-lg" />
                              <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} className="w-9 bg-gradient-to-t from-amber-500 to-orange-500 rounded-t-lg shadow-md shadow-orange-500/10 relative group">
                                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[9px] font-black bg-slate-900 text-white px-1.5 py-0.5 rounded">100%</span>
                              </motion.div>
                              <motion.div initial={{ height: 0 }} animate={{ height: '55%' }} className="w-9 bg-slate-100 rounded-t-lg" />
                            </div>
                            <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2 px-2 uppercase tracking-wider">
                              <span>Q1 Log</span><span>Q2 Sync</span><span>Active Track</span><span>Projected</span>
                            </div>
                          </motion.div>
                        )}

                        {/* Spend Analytics: Corporate financial blocks */}
                        {segments[activeTab].mockType === 'metrics' && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-4 w-full text-left">
                            <div className="border border-slate-100 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white shadow-2xs relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-bl-full pointer-events-none" />
                              <span className="text-[10px] font-extrabold text-slate-400 block uppercase tracking-wider">Retainer Leakage Cap</span>
                              <span className="text-2xl font-black text-slate-800 tracking-tight mt-1.5 block">$14,200</span>
                              <span className="text-[10px] text-emerald-600 font-bold mt-1 block">Within safe boundaries</span>
                            </div>
                            <div className="border border-slate-100 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white shadow-2xs relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-bl-full pointer-events-none" />
                              <span className="text-[10px] font-extrabold text-slate-400 block uppercase tracking-wider">Algorithmic Risk Index</span>
                              <span className="text-2xl font-black text-blue-600 tracking-tight mt-1.5 block">0.00%</span>
                              <span className="text-[10px] text-blue-500 font-bold mt-1 block">Optimal network state mapping</span>
                            </div>
                          </motion.div>
                        )}

                      </div>
                    </div>

                    {/* Translucent Glass Overlays Footer Label */}
                    <div className="glass-card-overlay">
                      <div className="overlay-header">
                        <Zap className="overlay-icon text-blue-600" />
                        <span className="overlay-text font-black text-[10px] text-slate-800">AUTOMATION MATRIX ACTIVE</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}