import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Scale, Zap, ArrowUpRight, Network, Command, Terminal, Globe, Users2 } from 'lucide-react';
import './AboutUs.css';

export default function AboutUs() {
  
  const values = [
    { num: "01", icon: <Shield className="v-ico" />, title: "Ironclad Ledger Integrity", desc: "Every telemetry signal, matter detail, and operational log is permanently authenticated across client nodes using strict TLS 1.3 standards safely." },
    { num: "02", icon: <Cpu className="v-ico" />, title: "Agentic Network Autonomy", desc: "Moving completely past old linear database setups to live neural graph structures that map out jurisdictional overlaps automatically." },
    { num: "03", icon: <Scale className="v-ico" />, title: "Automated Compliance Sync", desc: "Instant automated parsing of fast-changing global compliance changes to match active enterprise courtroom dynamics perfectly." },
    { num: "04", icon: <Zap className="v-ico" />, title: "Sub-Millisecond Execution", desc: "Wiping out the operational slowdowns caused by old index tracking models through the use of lightning-fast compiled system arrays." }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  return (
    <div className="premium-about-canvas">
      
      {/* 🌌 SECTION 1: HERO BANNER TECH-GRIDS & IMAGE FRAMES */}
      <section className="premium-about-hero">
        <div className="premium-about-bg-grid" />
        <div className="premium-about-aura-glow" />
        <div className="premium-ambient-wave-line" />
        
        <div className="premium-about-container">
          <div className="hero-split-layout">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="hero-left-text"
            >
              <div className="hero-micro-badge">
                <Command className="w-3.5 h-3.5 mr-1.5 animate-spin" style={{ animationDuration: '12s' }} />
                <span>SYSTEM ORIGIN MATRIX</span>
              </div>
              <h1 className="hero-main-title">
                The absolute standard for <br />
                <span className="brand-blue-accent-text-glow">high-throughput</span> enterprise legal engines.
              </h1>
              <p className="hero-subtitle-paragraphs">
                Litify CRM is engineered as an elastic architectural framework that handles complex file intake parameters and secure data compilation for high-stakes law firms.
              </p>
              <div className="hero-btn-group-flex">
                <button className="hero-filled-blue-btn">Explore Systems</button>
                <button className="hero-ghost-tech-btn">Infrastructure Specs</button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95, r: 2 }}
              animate={{ opacity: 1, scale: 1, r: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="hero-right-visual-frame"
            >
              <div className="luxury-outer-border-trail">
                <div className="luxury-image-mockup-placeholder">
                  <div className="abstract-tech-crosshairs" />
                  <div className="laser-scanner-line-simulation" />
                  <Network className="center-floating-vector-icon" />
                  <div className="card-overlay-telemetry-badge">
                    <span className="telemetry-pulse-dot" /> SYSTEM_STREAM_OK
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 📊 SECTION 2: METRIC MATRIX LEDGER TICKER */}
      <section className="premium-ticker-section">
        <div className="premium-about-container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="ticker-grid-framework"
          >
            {[
              { num: "$4.2B+", txt: "Active Case Capital Verified" },
              { num: "12M+", txt: "Secure Immutable Ledger Nodes" },
              { num: "0.00ms", txt: "Search Response Query Latency" },
              { num: "100%", txt: "Conflict Diagnostics Precision" }
            ].map((stat, i) => (
              <motion.div variants={fadeUp} key={i} className="ticker-card-cell">
                <h2 className="ticker-giant-number">{stat.num}</h2>
                <span className="ticker-meta-label">{stat.txt}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🏛️ SECTION 3: CORE PLATFORM THESIS STATEMENT */}
      <section className="premium-thesis-section">
        <div className="premium-about-container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="thesis-split-grid"
          >
            <div className="thesis-left-header">
              <span className="section-mini-tag">PLATFORM CORE THESIS</span>
              <h2 className="thesis-main-heading">Why standard database structures introduce operational latency.</h2>
            </div>
            <div className="thesis-right-description">
              <p className="thesis-heavy-p">
                Traditional CRM architecture treats high-stakes case profiles as static rows. When ingestion demand scales across thousands of data points, these rigid rows fail to sync properly.
              </p>
              <p className="thesis-light-p">
                Our alternative is a completely active, multi-tenant network graph layer that anticipates file distribution pathways, invoice processing parameters, and audit-ready legal nodes natively.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ⚡ SECTION 4: 2x2 HIGH-CONTRAST INTERACTIVE PILLARS */}
      <section className="premium-pillars-section">
        <div className="premium-about-container">
          <div className="section-center-head-block">
            <span className="section-mini-tag text-center-block">ENGINEERING BLUEPRINTS</span>
            <h2 className="thesis-main-heading">Designed for elite operational performance.</h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="pillars-interactive-grid"
          >
            {values.map((val, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -8, borderColor: '#2563eb', boxShadow: '0 25px 50px -12px rgba(37,99,235,0.08)' }}
                className="pillar-interactive-luxury-card group"
              >
                <div className="card-top-header-row">
                  <div className="card-luxury-icon-box">{val.icon}</div>
                  <span className="card-matrix-counter">{val.num}</span>
                </div>
                <h4 className="pillar-card-headline-text">{val.title}</h4>
                <p className="pillar-card-body-description">{val.desc}</p>
                <div className="pillar-bottom-interactive-accent" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🛠️ SECTION 5: LIVE INFRASTRUCTURE CODE SHOWCASE WINDOW */}
      <section className="premium-showcase-window-section">
        <div className="premium-about-container">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="industrial-mock-window"
          >
            <div className="industrial-window-header">
              <div className="window-dots-deck">
                <span className="win-dot w-red" />
                <span className="win-dot w-yellow" />
                <span className="win-dot w-green" />
              </div>
              <div className="window-address-bar-field">litify://core-telemetry/conflict-scans</div>
            </div>
            <div className="industrial-window-body">
              <div className="terminal-prompt-row">
                <Terminal className="w-4 h-4 text-blue-500 animate-pulse" />
                <span className="terminal-code-string">initiate_autonomous_discovery_scan --verbose --node=all</span>
              </div>
              <div className="terminal-output-grid-display">
                <div className="output-node-block token-glow-blue">📂 Ingestion Streams: SECURE</div>
                <div className="output-node-block token-glow-indigo">🛡️ Hardware Validation: 100% PASS</div>
                <div className="output-node-block token-glow-cyan">⚡ Encryption Layer: TLS 1.3</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 📈 SECTION 6: SYSTEM LIFECYCLE ROADMAP DEVELOPMENT TRACK */}
      <section className="premium-roadmap-section">
        <div className="premium-about-container">
          <div className="section-center-head-block">
            <span className="section-mini-tag text-center-block">SYSTEM GENESIS TIMELINE</span>
            <h2 className="thesis-main-heading">Our Ongoing Engineering Milestones.</h2>
          </div>

          <div className="roadmap-axis-wrapper">
            <div className="roadmap-center-spinal-line" />
            
            {[
              { year: "2024", title: "Bare-Metal Kernel Configuration", d: "Designed the foundation of our multi-tenant software, optimizing data retrieval routes for complex legal corporate assets." },
              { year: "2025", title: "Agentic AI Orchestration Integration", d: "Deployed our specialized Agentic Case Expert (ACE) sub-routines, allowing zero-lag automated parsing of large file discovery batches." },
              { year: "2026", title: "Global Cross-Jurisdiction Scale", d: "Expanding into international markets, deploying distributed server clusters to securely manage multi-region legal compliance operations." }
            ].map((node, i) => (
              <div key={i} className={`roadmap-node-row-card ${i % 2 === 0 ? 'align-node-left' : 'align-node-right'}`}>
                <motion.div 
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="roadmap-inner-payload-card"
                >
                  <span className="roadmap-year-badge">{node.year}</span>
                  <h4 className="roadmap-node-headline-text">{node.title}</h4>
                  <p className="roadmap-node-body-paragraph">{node.d}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 👥 SECTION 7: ELITE EXECUTIVE ARCHITECTS PORTFOLIO */}
      <section className="premium-team-section">
        <div className="premium-about-container">
          <div className="section-center-head-block">
            <span className="section-mini-tag text-center-block">THE TEAM</span>
            <h2 className="thesis-main-heading">Executive Leadership & Core Engineers.</h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="team-luxury-triple-grid"
          >
            {[
              { n: "Julian Vance", r: "Chief Executive Architect", o: "Ex-Stripe Infrastructure Core", b: "Re-engineering base data layers to scale enterprise software capacity effortlessly.", icon: <Command className="team-abstract-mesh-icon" /> },
              { n: "Elena Rostova", r: "Director of Artificial Intelligence", o: "Stanford Neural Systems Lab", b: "Developing intelligent routing systems tailored for secure discovery data processing.", icon: <Globe className="team-abstract-mesh-icon" /> },
              { n: "Marcus Thorne", r: "Principal Security Engineer", o: "Ex-Palantir Systems Architect", b: "Securing all data pathways against external intrusions and potential vector vulnerabilities.", icon: <Users2 className="team-abstract-mesh-icon" /> }
            ].map((leader, i) => (
              <motion.div variants={fadeUp} key={i} className="team-premium-profile-card group">
                <div className="profile-top-abstract-image-frame">
                  <div className="profile-placeholder-minimalist-canvas">
                    <div className="canvas-crosshair-lines" />
                    {leader.icon}
                  </div>
                  <div className="profile-hover-blue-tint-overlay" />
                </div>
                <div className="profile-meta-content-block">
                  <span className="profile-origin-badge-text">{leader.o}</span>
                  <h4 className="profile-name-string">{leader.n}</h4>
                  <span className="profile-role-string-caption">{leader.r}</span>
                  <p className="profile-bio-description-p">{leader.b}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🚀 SECTION 8: GLOBAL CLOSING CTA PLATFORM DISPATCH BAND */}
      <section className="premium-closing-cta-band-section">
        <div className="cta-deep-blue-radial-wash" />
        <div className="premium-about-container relative-content-layer">
          <h2 className="cta-giant-heading">Ready to configure your system nodes?</h2>
          <p className="cta-body-paragraph-desc">Experience firsthand the performance advantages of an engine engineered strictly for elite corporate and enterprise litigation environments.</p>
          <motion.button 
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="cta-luxury-primary-action-trigger-btn"
          >
            Request Architecture Review <ArrowUpRight className="w-4 h-4 ml-2 inline-block" />
          </motion.button>
        </div>
      </section>

    </div>
  );
}