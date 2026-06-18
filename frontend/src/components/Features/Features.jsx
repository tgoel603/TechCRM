import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, FileText, CheckCircle, ArrowRight, ShieldCheck, Zap, Scale, BarChart3, Clock, Wallet } from 'lucide-react';
import './Features.css';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlatformAction, setIsPlatformAction] = useState(true);

  const segments = [
    { 
      title: 'Intake Management', 
      tagline: 'Standardize client onboarding channels.', 
      desc: 'Convert structural lookups automatically with dynamic questionnaire forms that pass clearance logs directly into active databases.',
      icon: <Scale className="tab-embed-icon" />,
      bullets: ['Automated milestone checking metrics', 'Seamless customer data mapping'],
      mockType: 'form'
    },
    { 
      title: 'Matter Management', 
      tagline: 'Centralized matter intelligence tracks.', 
      desc: 'Maintain a single pane of glass workflow for litigation life cycles, compliance frameworks, and cross-entity file connections.',
      icon: <Layers className="tab-embed-icon" />,
      bullets: ['Predictive phase progression gauges', 'Asynchronous timeline logging updates'],
      mockType: 'timeline'
    },
    { 
      title: 'Document AI', 
      tagline: 'Asynchronous template logic assembly.', 
      desc: 'Draft structural complex agreements seamlessly, compile conditional attachments, and manage verification protocols instantly.',
      icon: <FileText className="tab-embed-icon" />,
      bullets: ['Native digital signature token arrays', 'Conditional clauses clause generator'],
      mockType: 'docs'
    },
    { 
      title: 'Time & Invoicing', 
      tagline: 'Precision ledger performance arrays.', 
      desc: 'Transform operational minutes into automated ledger files directly matching target parameters without invoicing friction.',
      icon: <Clock className="tab-embed-icon" />,
      bullets: ['LEDES standard file output loops', 'Dynamic tiered rate allocation rules'],
      mockType: 'chart'
    },
    { 
      title: 'Spend Analytics', 
      tagline: 'Enterprise margin defense systems.', 
      desc: 'Track third-party legal retainers, validate automated cap triggers, and eliminate processing waste natively.',
      icon: <Wallet className="tab-embed-icon" />,
      bullets: ['Vendor rate threshold monitors', 'Predictive exposure allocation layers'],
      mockType: 'metrics'
    }
  ];

  return (
    <div className="features-wrapper">
      
      {/* Blueprint Dark Header Band */}
      <section className="dark-grid-strip">
        <div className="grid-overlay" />
        <div className="strip-content">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="strip-heading"
          >
            Trade in your <span className="strikethrough text-slate-500">system of record</span> <br />
            for a <span className="underline-accent">platform of action</span>.
          </motion.h2>
          
          {/* Enhanced Ultra-Premium Switch Layout */}
          <div className="toggle-badge-dock" onClick={() => setIsPlatformAction(!isPlatformAction)}>
            <div className="toggle-track-container">
              <motion.div 
                className="toggle-active-bg-pill"
                animate={{ x: isPlatformAction ? '100%' : '0%' }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              />
              <span className={`toggle-label-span ${!isPlatformAction ? 'text-dark-active' : ''}`}>System of Record</span>
              <span className={`toggle-label-span ${isPlatformAction ? 'text-dark-active' : ''}`}>Platform of Action <ArrowRight className="w-3.5 h-3.5 ml-1 inline" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Features Tab Deck Layout View */}
      <section className="core-features-deck">
        <div className="deck-container">
          <div className="deck-header-text">
            <span className="pill-tag-blue">Core Insights</span>
            <h3 className="deck-main-title">
              Designed for performance, <br />built for what <span className="font-serif-premium italic title-accent-serif">matters</span>.
            </h3>
          </div>

          {/* Sub Tab Navigation Horizontal Chip Scroll Track */}
          <div className="features-tab-bar-scroller">
            <div className="features-tab-bar">
              {segments.map((item, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`tab-btn-pill ${activeTab === idx ? 'tab-active' : 'tab-inactive'}`}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Canvas Frame Card View Block */}
          <div className="active-card-frame">
            <div className="card-frame-grid">
              
              <div className="card-text-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    <span className="panel-tagline-text">{segments[activeTab].tagline}</span>
                    <h4 className="panel-main-title">{segments[activeTab].title}</h4>
                    <p className="panel-desc-para">{segments[activeTab].desc}</p>
                    
                    <ul className="panel-bullet-list">
                      {segments[activeTab].bullets.map((b, bIdx) => (
                        <motion.li 
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: bIdx * 0.1 }}
                          key={bIdx} 
                          className="bullet-item"
                        >
                          <CheckCircle className="bullet-check-icon" />
                          <span>{b}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Upgraded Premium Floating Canvas Visualizer Frame */}
              <div className="card-media-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.97, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -15 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="media-frame-container"
                  >
                    <div className="dashboard-mock-window">
                      <div className="mock-window-header">
                        <div className="mock-dots">
                          <span className="dot bg-slate-300" />
                          <span className="dot bg-slate-300" />
                          <span className="dot bg-slate-300" />
                        </div>
                        <div className="mock-search-bar">techcrm://network-node/{segments[activeTab].title.toLowerCase().replace(" ", "-")}</div>
                      </div>

                      <div className="mock-window-body">
                        {segments[activeTab].mockType === 'form' && (
                          <div className="mock-inner-animate space-y-3.5">
                            <div className="h-6 bg-slate-100 rounded-md w-1/4" />
                            <div className="h-10 bg-slate-50 border border-slate-100 rounded-xl w-full" />
                            <div className="h-10 bg-slate-50 border border-slate-100 rounded-xl w-full" />
                            <div className="h-10 bg-slate-50 border border-slate-100 rounded-xl w-4/5" />
                          </div>
                        )}

                        {segments[activeTab].mockType === 'timeline' && (
                          <div className="mock-inner-animate space-y-5 relative py-2">
                            <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-slate-100" />
                            {['Lead Extraction System', 'Automated Conflict Validation', 'Matter Profile Dispatched'].map((t, i) => (
                              <div key={i} className="flex items-center gap-4 pl-4">
                                <div className="w-4 h-4 rounded-full bg-blue-600 ring-4 ring-blue-50 z-10" />
                                <div className="h-9 bg-slate-50 rounded-xl flex-1 text-xs font-semibold text-slate-700 flex items-center px-4 border border-slate-100/70 shadow-2xs">{t}</div>
                              </div>
                            ))}
                          </div>
                        )}

                        {segments[activeTab].mockType === 'docs' && (
                          <div className="mock-inner-animate space-y-3">
                            <div className="h-3.5 bg-slate-200 rounded w-2/3" />
                            <div className="h-3.5 bg-slate-100 rounded w-5/6" />
                            <div className="h-12 bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4 flex items-center justify-between text-emerald-800 font-bold text-xs mt-6 shadow-2xs">
                              <span className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                                Global Signatures Secured
                              </span>
                              <span className="bg-emerald-600 text-white px-2.5 py-0.5 rounded-md text-[10px]">Vault Verified</span>
                            </div>
                          </div>
                        )}

                        {segments[activeTab].mockType === 'chart' && (
                          <div className="mock-inner-animate flex items-end gap-4 h-32 pt-4 justify-around px-4">
                            <div className="w-10 bg-slate-100 h-1/3 rounded-t-lg transition-all" />
                            <div className="w-10 bg-slate-100 h-2/3 rounded-t-lg transition-all" />
                            <div className="w-10 bg-gradient-to-t from-blue-600 to-sky-400 h-full rounded-t-lg shadow-md shadow-blue-500/10" />
                            <div className="w-10 bg-slate-100 h-1/2 rounded-t-lg transition-all" />
                          </div>
                        )}

                        {segments[activeTab].mockType === 'metrics' && (
                          <div className="mock-inner-animate grid grid-cols-2 gap-4">
                            <div className="border border-slate-100 p-4 rounded-2xl bg-slate-50/60 shadow-2xs">
                              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Retainer Caps</span>
                              <span className="text-2xl font-black text-slate-800 tracking-tight mt-1 block">$14,200</span>
                            </div>
                            <div className="border border-slate-100 p-4 rounded-2xl bg-slate-50/60 shadow-2xs">
                              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Leakage Index</span>
                              <span className="text-2xl font-black text-blue-600 tracking-tight mt-1 block">0.00%</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Integrated Translucent Glass Overlays */}
                    <div className="glass-card-overlay">
                      <div className="overlay-header">
                        <Zap className="overlay-icon animate-pulse" />
                        <span className="overlay-text">Engine Optimized</span>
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