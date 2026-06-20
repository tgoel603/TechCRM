import React from 'react';
import { motion } from 'framer-motion';
// 🏛️ ALL ROADMAP, SLIDER & ENGINE ARROWS REGISTERED NATIVELY HERE
import { Shield, Cpu, Scale, Zap, ArrowUpRight, Network, Command, Terminal, Globe, Users2, Layers, Database, ArrowLeft, ArrowRight } from 'lucide-react';
import './AboutUs.css';

export default function AboutUs() {
  
  const values = [
    { num: "01", icon: <Shield className="v-ico" />, title: "Ironclad Ledger Integrity", desc: "Every telemetry signal, matter detail, and operational log is permanently authenticated across client nodes using strict TLS 1.3 standards safely." },
    { num: "02", icon: <Cpu className="v-ico" />, title: "Agentic Network Autonomy", desc: "Moving completely past old linear database setups to live neural graph structures that map out jurisdictional overlaps automatically." },
    { num: "03", icon: <Scale className="v-ico" />, title: "Automated Compliance Sync", desc: "Instant automated parsing of fast-changing global compliance changes to match active enterprise courtroom dynamics perfectly." },
    { num: "04", icon: <Zap className="v-ico" />, title: "Sub-Millisecond Execution", desc: "Wiping out the operational slowdowns caused by old index tracking models through the use of lightning-fast compiled system arrays." }
  ];

  // Professional Layer Spring Variants for ultra-premium entry feel
  const dynamicFadeUp = {
    hidden: { opacity: 0, y: 35, scale: 0.99 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
  };

  return (
    <div className="premium-about-canvas">
      
      {/* 🌌 SECTION 1: HERO BANNER TECH-GRIDS & EXTRA LUXURY GLOWS */}
      <section className="premium-about-hero">
        <div className="premium-about-bg-grid" />
        <div className="premium-about-aura-glow" />
        <div className="premium-secondary-neon-glow" />
        <div className="premium-ambient-wave-line" />
        
        <div className="premium-about-container">
          <div className="hero-split-layout">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={dynamicFadeUp}
              className="hero-left-text"
            >
              <div className="hero-micro-badge">
                <Command className="w-3.5 h-3.5 mr-1.5 animate-spin-slow" />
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
                <button className="hero-filled-blue-btn">
                  Explore Systems <ArrowUpRight className="w-4 h-4 ml-1.5 inline" />
                </button>
                <button className="hero-ghost-tech-btn">Infrastructure Specs</button>
              </div>
            </motion.div>

            {/* Asymmetric 3D Glass Layer Node Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.93, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="hero-right-visual-frame"
            >
              <div className="luxury-outer-border-trail">
                <div className="luxury-image-mockup-placeholder group">
                  <div className="abstract-tech-crosshairs" />
                  <div className="laser-scanner-line-simulation" />
                  <div className="ambient-inner-radial-shimmer" />
                  <Network className="center-floating-vector-icon" />
                  <div className="card-overlay-telemetry-badge">
                    <span className="telemetry-pulse-dot" /> SYSTEM_STREAM_ONLINE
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
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="ticker-grid-framework"
          >
            {[
              { num: "$4.2B+", txt: "Active Case Capital Verified" },
              { num: "12M+", txt: "Secure Immutable Ledger Nodes" },
              { num: "0.00ms", txt: "Search Response Query Latency" },
              { num: "100%", txt: "Conflict Diagnostics Precision" }
            ].map((stat, i) => (
              <motion.div variants={dynamicFadeUp} key={i} className="ticker-card-cell">
                <div className="ticker-interior-box">
                  <h2 className="ticker-giant-number">{stat.num}</h2>
                  <div className="ticker-horizontal-divider-line" />
                  <span className="ticker-meta-label">{stat.txt}</span>
                </div>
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
            variants={dynamicFadeUp}
            className="thesis-split-grid"
          >
            <div className="thesis-left-header">
              <div className="thesis-caps-badge">THE ARCHITECTURE DILEMMA</div>
              <h2 className="thesis-main-heading">Why standard database structures introduce operational latency.</h2>
            </div>
            <div className="thesis-right-description">
              <div className="thesis-quote-border-bracket" />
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

   {/* ⚡ SECTION 4: 3D LUXURY FLIPPING BLUEPRINTS GRID */}
<section className="premium-pillars-section">
  <div className="premium-about-container">
    <div className="section-center-head-block text-center-alignment">
      <span className="section-mini-tag center-tag">ENGINEERING BLUEPRINTS</span>
      <h2 className="thesis-main-heading text-center">Designed for elite operational performance.</h2>
      <p className="section-sub-heading-center">Hover over any protocol node to flip the container and inspect bare-metal system architecture variables natively.</p>
    </div>

    <div className="pillars-flipping-matrix-grid">
      {values.map((val, idx) => (
        <div key={idx} className="flip-card-3d-wrapper">
          <div className="flip-card-inner-engine">
            
            {/* 🟦 FRONT VIEW: CLEAN GEOMETRIC SLATE */}
            <div className="flip-card-front-slate">
              <div className="front-top-flex">
                <div className="front-luxury-icon-box">{val.icon}</div>
                <span className="front-matrix-counter">{val.num}</span>
              </div>
              <h4 className="pillar-card-headline-text-center">{val.title}</h4>
              <div className="front-interactive-hint">
                <span>Inspect Protocol</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1 inline" />
              </div>
              <div className="front-bottom-accent-bar" />
            </div>

            {/* ⬜ BACK VIEW: GLOSSY LIGHT TELEMETRY INSIGHT */}
            <div className="flip-card-back-slate">
              <div className="back-ambient-glow" />
              <span className="back-matrix-counter-watermark">{val.num}</span>
              <h4 className="back-card-title">{val.title}</h4>
              <p className="pillar-card-body-description-center">{val.desc}</p>
              <div className="back-status-node">
                <span className="back-pulse-indicator" /> Secure Node Active
              </div>
            </div>

          </div>
        </div>
      ))}
    </div>
  </div>
</section>

    

{/* 📈 SECTION 6: THE ARCHITECTURAL INFOGRAPHIC LIFECYCLE TIMELINE */}
<section className="premium-roadmap-section">
  <div className="premium-roadmap-mesh-overlay" />
  <div className="premium-roadmap-radial-glow" />
  
  <div className="premium-about-container">
    <div className="section-center-head-block text-center-alignment">
      <div className="roadmap-micro-tag-badge center-tag">
        <Layers className="w-3.5 h-3.5 mr-1.5 text-blue-600 animate-pulse" />
        <span>SYSTEM GENESIS TIMELINE</span>
      </div>
      <h2 className="thesis-main-heading text-center">Our Ongoing Engineering Milestones.</h2>
      <p className="section-sub-heading-center">Tracing the foundational upgrades from single bare-metal deployment to international server graph distribution layers safely.</p>
    </div>

    <div className="roadmap-axis-wrapper">
      {/* Central High-Intensity Spinal Laser Fluid */}
      <div className="roadmap-center-spinal-line">
        <div className="spinal-liquid-laser-pulse" />
      </div>
      
      {[
        { 
          year: "2024", 
          title: "Bare-Metal Kernel Configuration", 
          d: "Designed the foundation of our multi-tenant software, optimizing data retrieval routes for complex legal corporate assets.",
          badge: "v1.0 Core Active",
          stats: "Latency: 0.12ms",
          gradientClass: "vibrant-gradient-sky",
          vector: <Database className="roadmap-luxury-infographic-vector" />
        },
        { 
          year: "2025", 
          title: "Agentic AI Orchestration Integration", 
          d: "Deployed our specialized Agentic Case Expert (ACE) sub-routines, allowing zero-lag automated parsing of large file discovery batches.",
          badge: "v2.4 Neural Sync",
          stats: "Tokens/sec: 140k",
          gradientClass: "vibrant-gradient-royal",
          vector: <Cpu className="roadmap-luxury-infographic-vector" />
        },
        { 
          year: "2026", 
          title: "Global Cross-Jurisdiction Scale", 
          d: "Expanding into international markets, deploying distributed server clusters to securely manage multi-region legal compliance operations.",
          badge: "v3.0 Multi-Region",
          stats: "Nodes: Active Graph",
          gradientClass: "vibrant-gradient-cyan",
          vector: <Globe className="roadmap-luxury-infographic-vector" />
        }
      ].map((node, i) => (
        <div key={i} className={`roadmap-node-row-card ${i % 2 === 0 ? 'align-node-left' : 'align-node-right'}`}>
          
          {/* Axis Node Pulsing Core */}
          <div className="roadmap-pulse-anchor-node">
            <div className="anchor-inner-core" />
          </div>

          {/* 🟦 THE SYSTEM METRICS CONTENT CARD */}
          <motion.div 
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 30 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.015 }}
            className="roadmap-inner-payload-card group"
          >
            <div className="roadmap-card-glass-shimmer" />
            
            <div className="roadmap-card-header-flex">
              <span className="roadmap-year-badge">{node.year}</span>
              <span className="roadmap-version-tag">{node.badge}</span>
            </div>
            
            <h4 className="roadmap-node-headline-text">{node.title}</h4>
            <p className="roadmap-node-body-paragraph">{node.d}</p>
            
            <div className="roadmap-card-footer-telemetry">
              <span className="telemetry-stat-label-node">{node.stats}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.div>

          {/* 🖼️ THE BLANK SIDE FILLER: VIBRANT DUAL-TONE ABSTRACT GRAPHIC HOLDER */}
          <motion.div
            initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.08 }}
            whileHover={{ scale: 1.03, rotate: i % 2 === 0 ? 1 : -1 }}
            className="roadmap-blank-side-image-luxury-panel"
          >
            <div className="blank-side-outer-ring">
              <div className={`blank-side-internal-tech-canvas ${node.gradientClass}`}>
                <div className="canvas-luxury-fluid-mesh" />
                <div className="canvas-glassy-blur-card">
                  {node.vector}
                  <span className="canvas-glass-badge-label">{node.year} ENGINE LAYER</span>
                </div>
                {/* Micro Aesthetic Geometric Markers */}
                <div className="canvas-tech-corner-marker marker-tl" />
                <div className="canvas-tech-corner-marker marker-br" />
              </div>
            </div>
          </motion.div>

        </div>
      ))}
    </div>
  </div>
</section>

    {/* 👥 SECTION 6: ELITE EXECUTIVE ARCHITECTS PORTFOLIO CAROUSEL */}
<section className="premium-team-section">
  <div className="premium-about-container">
    
    {/* 🎯 Headings & Subheadings centered cleanly */}
    <div className="section-center-head-block text-center-alignment">
      <span className="section-mini-tag center-tag">THE ARCHITECTS</span>
      <h2 className="thesis-main-heading text-center">Executive Leadership & Core Engineers.</h2>
      <p className="section-sub-heading-center">Meet the system engineers and infrastructure specialists delivering cryptographic integrity across active legal enterprise nodes.</p>
    </div>

    {/* 🔄 CAROUSEL CONTROLLER CONTAINER */}
    <div className="team-carousel-viewport-wrapper">
      
      {/* ⬅️ PREVIOUS SLIDER TRIGGER ARROW */}
      <button 
        className="carousel-control-arrow-btn arrow-pos-left" 
        onClick={() => {
          const container = document.getElementById('team-luxury-slider-grid');
          if (container) container.scrollBy({ left: -360, behavior: 'smooth' });
        }}
        aria-label="Previous Slide"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* ➡️ NEXT SLIDER TRIGGER ARROW */}
      <button 
        className="carousel-control-arrow-btn arrow-pos-right" 
        onClick={() => {
          const container = document.getElementById('team-luxury-slider-grid');
          if (container) container.scrollBy({ left: 360, behavior: 'smooth' });
        }}
        aria-label="Next Slide"
      >
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* THE SCROLLABLE TRACK */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
        }}
        id="team-luxury-slider-grid"
        className="team-luxury-slider-scroll-track"
      >
        {[
          { n: "Julian Vance", r: "Chief Executive Architect", o: "Ex-Stripe Infrastructure Core", b: "Re-engineering base data layers to scale enterprise software capacity effortlessly.", icon: <Command className="team-abstract-mesh-icon" />, bgClass: "team-mesh-sky" },
          { n: "Elena Rostova", r: "Director of Artificial Intelligence", o: "Stanford Neural Systems Lab", b: "Developing intelligent routing systems tailored for secure discovery data processing.", icon: <Globe className="team-abstract-mesh-icon" />, bgClass: "team-mesh-royal" },
          { n: "Marcus Thorne", r: "Principal Security Engineer", o: "Ex-Palantir Systems Architect", b: "Securing all data pathways against external intrusions and potential vector vulnerabilities.", icon: <Users2 className="team-abstract-mesh-icon" />, bgClass: "team-mesh-cyan" }
        ].map((leader, i) => (
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 16 } }
            }}
            key={i} 
            className="team-premium-profile-card group"
          >
            {/* Soft Dual-Tone Layer Image Container Frame */}
            <div className="profile-top-abstract-image-frame">
              <div className={`profile-placeholder-minimalist-canvas ${leader.bgClass}`}>
                <div className="canvas-crosshair-lines" />
                <div className="canvas-glass-shimmer-halo" />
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
            <div className="profile-card-bottom-bar-accent" />
          </motion.div>
        ))}
      </motion.div>
    </div>

  </div>
</section>


      {/* 🚀 SECTION 7: GLOBAL CLOSING CTA PLATFORM DISPATCH BAND */}
      <section className="premium-closing-cta-band-section">
        <div className="cta-deep-blue-radial-wash" />
        <div className="premium-about-container relative-content-layer">
          <h2 className="cta-giant-heading">Ready to configure your system nodes?</h2>
          <p className="cta-body-paragraph-desc">Experience firsthand the performance advantages of an engine engineered strictly for elite corporate and enterprise litigation environments.</p>
          <motion.button 
            whileHover={{ scale: 1.03, y: -2 }}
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