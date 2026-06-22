import { useState, useEffect, useRef } from 'react';
import {
  Layers,
  FileText,
  CheckCircle,
  ArrowRight,
  Zap,
  Scale,
  Clock,
  Wallet,
  Terminal,
  Network,
  UserCheck,
  ShieldCheck,
  Database,
  Cpu,
  Activity,
  Sparkles,
  FolderOpen,
  BarChart2
} from 'lucide-react';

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
    tagline: 'Lead Capture & Validation',
    icon: <UserCheck className="w-4 h-4" />,
    mockType: 'form',
    themeColor: 'from-emerald-400 to-teal-500',
    glowColor: 'rgba(16,185,129,0.08)',
    desc: 'Capture, qualify, and convert leads with dynamic intake forms that validate in real time — no spreadsheet hand-offs.',
    bullets: [
      'Dynamic questionnaires tailored per practice area',
      'Conflict-of-interest check on every new lead',
      'Auto-assign matter from intake submission',
    ],
  },
  {
    title: 'Matter Management',
    tagline: 'Case Lifecycle Tracking',
    icon: <FolderOpen className="w-4 h-4" />,
    mockType: 'timeline',
    themeColor: 'from-blue-400 to-indigo-500',
    glowColor: 'rgba(37,99,235,0.08)',
    desc: 'Track every matter from intake to close on a single timeline — hearings, tasks, deadlines, and team notes unified.',
    bullets: [
      'Jurisdiction-aware statutory deadline calculator',
      'Role-filtered matter views for each team member',
      'Task dependencies with completion gate logic',
    ],
  },
  {
    title: 'Document AI',
    tagline: 'Vault & Smart Classification',
    icon: <FileText className="w-4 h-4" />,
    mockType: 'docs',
    themeColor: 'from-purple-400 to-pink-500',
    glowColor: 'rgba(168,85,247,0.08)',
    desc: 'Store, version, and retrieve every document with AI-powered classification — no more hunting through shared drives.',
    bullets: [
      'Auto-tag documents by matter, type, and party',
      'Immutable audit log for every view, edit, and share',
      'One-click retainer and NDA vault sync',
    ],
  },
  {
    title: 'Time & Invoicing',
    tagline: 'Billing & Trust Accounting',
    icon: <Clock className="w-4 h-4" />,
    mockType: 'chart',
    themeColor: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(245,158,11,0.08)',
    desc: 'Stopwatch time entry, IOLTA-compliant trust ledgers, and auto-generated invoices — all tied to the matter.',
    bullets: [
      'One-click Stripe and Razorpay invoice dispatch',
      'IOLTA trust account ledger with overdraft guard',
      'Billable vs. non-billable hour breakdown per attorney',
    ],
  },
  {
    title: 'Spend Analytics',
    tagline: 'Cost Intelligence Engine',
    icon: <BarChart2 className="w-4 h-4" />,
    mockType: 'metrics',
    themeColor: 'from-cyan-400 to-sky-500',
    glowColor: 'rgba(6,182,212,0.08)',
    desc: 'Real-time spend visibility across matters, clients, and attorneys — flag leakage before it hits the ledger.',
    bullets: [
      'Retainer burn-rate alert at configurable thresholds',
      'Per-attorney realization and collection rate tracking',
      'Custom report builder with export to PDF / CSV',
    ],
  },
];

function handleTabClick(idx) {
  setActiveTab(idx);
}
  const handleSecondaryTabClick = (idx) => {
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

   {/* Main Core Features Tab Section */}

    <section className="core-features-deck">
      <div className="deck-container">

        {/* Header */}
        <div className="deck-header-text">
          <span className="pill-tag-blue">Core Insights</span>
          <h3 className="deck-main-title">
            Designed for performance, <br />
            built for what <span className="title-accent-serif italic">matters</span>.
          </h3>
        </div>

        {/* Tab Navigation Bar */}
        <div className="features-tab-bar-scroller">
          <div className="features-tab-bar">
            {segments.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleTabClick(idx)}
                className={`tab-btn-pill ${activeTab === idx ? 'tab-active' : 'tab-inactive'}`}
                style={{ '--active-accent': activeTab === idx ? 'rgba(37,99,235,0.05)' : 'transparent' }}
              >
                <div className={`tab-icon-frame ${activeTab === idx ? 'tab-icon-blue' : 'tab-icon-slate'}`}>
                  {item.icon}
                </div>
                <span className="tab-title-string">{item.title}</span>

                {activeTab === idx && (
                  <motion.div
                    className="tab-progress-line"
                    style={{ background: `linear-gradient(to right, ${item.themeColor.replace('from-', '').replace(' to-', ', ')})` }}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 5.5, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Active Card Frame */}
        <div
          className="active-card-frame"
          style={{ '--dynamic-glow': segments[activeTab].glowColor }}
        >
          <div className="card-frame-grid">

            {/* Left: Text Panel */}
            <div className="card-text-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="text-panel-inner"
                >
                  <span className="panel-tagline-text">{segments[activeTab].tagline}</span>
                  <h4 className="panel-main-title">{segments[activeTab].title}</h4>
                  <p className="panel-desc-para">{segments[activeTab].desc}</p>

                  <ul className="panel-bullet-list">
                    {segments[activeTab].bullets.map((b, bIdx) => (
                      <motion.li
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: bIdx * 0.12 }}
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

            {/* Right: Media Panel */}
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

                    {/* Window Chrome */}
                    <div className="mock-window-header">
                      <div className="mock-dots">
                        <span className="dot dot-red" />
                        <span className="dot dot-amber" />
                        <span className="dot dot-green" />
                      </div>
                      <div className="mock-search-bar">
                        techcrm://network-node/{segments[activeTab].title.toLowerCase().replace(' ', '-')}
                      </div>
                    </div>

                    {/* === INTAKE MANAGEMENT: form + real photo === */}
                    {segments[activeTab].mockType === 'form' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mock-window-body mock-body-stacked">
                        <div className="mock-photo-strip">
                          <img
                            src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=800&q=80"
                            alt="Client intake portal"
                            className="mock-strip-img"
                          />
                          <div className="mock-photo-strip-overlay">
                            <span className="mock-photo-label">Client Intake Portal</span>
                          </div>
                        </div>
                        <div className="mock-content-block">
                          <div className="mock-alert-row mock-alert-green">
                            <UserCheck className="mock-alert-icon mock-alert-icon-green" />
                            <div>
                              <span className="mock-alert-title">Lead Validation Target Locked</span>
                              <span className="mock-alert-sub mock-alert-sub-green">Dynamic questionnaires validated securely</span>
                            </div>
                          </div>
                          <div className="mock-field-row">
                            <div className="mock-field">Client: A. Ramirez</div>
                            <div className="mock-field">Class Action Type</div>
                          </div>
                          <div className="mock-action-btn mock-action-btn-green">Execute Ingestion Sequence</div>
                        </div>
                      </motion.div>
                    )}

                    {/* === MATTER MANAGEMENT: timeline + real photo === */}
                    {segments[activeTab].mockType === 'timeline' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mock-window-body mock-body-stacked">
                        <div className="mock-photo-strip">
                          <img
                            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80"
                            alt="Matter pipeline view"
                            className="mock-strip-img"
                          />
                          <div className="mock-photo-strip-overlay">
                            <span className="mock-photo-label">Matter Pipeline View</span>
                          </div>
                        </div>
                        <div className="mock-content-block mock-timeline-block">
                          <div className="mock-timeline-spine" />
                          {[
                            { label: 'Ingestion Parsing Layer', active: true, desc: 'Structured matrix conversion logs verified' },
                            { label: 'Conflict Verification Array', active: true, desc: '0 matching entities across active nodes' },
                            { label: 'Matter Node Generation', active: false, desc: 'Awaiting deployment execution signatures' },
                          ].map((step, i) => (
                            <div key={i} className="mock-timeline-row">
                              <div className={`mock-timeline-dot ${step.active ? 'dot-active' : 'dot-inactive'}`} />
                              <div className="mock-timeline-card">
                                <h5 className="mock-timeline-title">{step.label}</h5>
                                <p className="mock-timeline-desc">{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* === DOCUMENT AI: docs + real photo === */}
                    {segments[activeTab].mockType === 'docs' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mock-window-body mock-body-stacked">
                        <div className="mock-photo-strip">
                          <img
                            src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=800&q=80"
                            alt="Document AI vault"
                            className="mock-strip-img"
                          />
                          <div className="mock-photo-strip-overlay">
                            <span className="mock-photo-label">Document AI Vault</span>
                          </div>
                        </div>
                        <div className="mock-content-block">
                          <div className="mock-doc-skeleton-block">
                            <div className="mock-skeleton mock-skeleton-purple mock-skeleton-short" />
                            <div className="mock-skeleton mock-skeleton-slate mock-skeleton-long" />
                            <div className="mock-skeleton mock-skeleton-slate mock-skeleton-mid" />
                          </div>
                          <div className="mock-doc-sync-bar">
                            <span className="mock-doc-sync-left">
                              <span className="mock-ping-dot" />
                              Custom Retainer Vault Sync Complete
                            </span>
                            <span className="mock-doc-verified-badge">Verified</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* === TIME & INVOICING: chart + real photo === */}
                    {segments[activeTab].mockType === 'chart' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mock-window-body mock-body-stacked">
                        <div className="mock-photo-strip">
                          <img
                            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80"
                            alt="Time and billing ledger"
                            className="mock-strip-img"
                          />
                          <div className="mock-photo-strip-overlay">
                            <span className="mock-photo-label">Time & Billing Ledger</span>
                          </div>
                        </div>
                        <div className="mock-content-block mock-chart-block">
                          <div className="mock-bar-chart">
                            <motion.div initial={{ height: 0 }} animate={{ height: '40%' }} transition={{ delay: 0.1 }} className="mock-bar mock-bar-slate" />
                            <motion.div initial={{ height: 0 }} animate={{ height: '70%' }} transition={{ delay: 0.2 }} className="mock-bar mock-bar-slate" />
                            <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ delay: 0.3 }} className="mock-bar mock-bar-peak">
                              <span className="mock-bar-peak-label">Peak</span>
                            </motion.div>
                            <motion.div initial={{ height: 0 }} animate={{ height: '55%' }} transition={{ delay: 0.4 }} className="mock-bar mock-bar-slate" />
                          </div>
                          <div className="mock-chart-labels">
                            <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* === SPEND ANALYTICS: metrics + real photo === */}
                    {segments[activeTab].mockType === 'metrics' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mock-window-body mock-body-stacked">
                        <div className="mock-photo-strip">
                          <img
                            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                            alt="Spend analytics dashboard"
                            className="mock-strip-img"
                          />
                          <div className="mock-photo-strip-overlay">
                            <span className="mock-photo-label">Spend Analytics Engine</span>
                          </div>
                        </div>
                        <div className="mock-content-block mock-metrics-grid">
                          <div className="mock-metric-card">
                            <span className="mock-metric-label">Retainer Leakage Cap</span>
                            <span className="mock-metric-value">$14,200</span>
                            <span className="mock-metric-sub mock-metric-sub-green">Within safe boundaries</span>
                          </div>
                          <div className="mock-metric-card">
                            <span className="mock-metric-label">Risk Index</span>
                            <span className="mock-metric-value mock-metric-value-blue">0.00%</span>
                            <span className="mock-metric-sub mock-metric-sub-blue">Optimal network state</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                  </div>

                  {/* Glass Overlay Badge */}
                  <div className="glass-card-overlay">
                    <div className="overlay-header">
                      <Zap className="overlay-icon" />
                      <span className="overlay-text">AUTOMATION MATRIX ACTIVE</span>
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