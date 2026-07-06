import React, { useState } from "react";
import { motion } from 'framer-motion';
import {
  Shield,
  Cpu,
  Scale,
  Zap,
  ArrowUpRight,
  Search,
  Command,
  Globe,
  Users2,
  Layers,
  Database,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import './AboutUs.css';

const VALUES = [
  {
    num: '01',
    icon: <Shield className="v-ico" />,
    title: 'Audit-First Architecture',
    desc: 'Every document view, edit, and share is written to an immutable log with user, IP, and timestamp — built for firms that get audited, not just inspected.',
  },
  {
    num: '02',
    icon: <Cpu className="v-ico" />,
    title: 'Role-Based by Design',
    desc: 'Attorneys, paralegals, accountants, and clients each see only what their role permits. Permissions are configured once, enforced everywhere.',
  },
  {
    num: '03',
    icon: <Scale className="v-ico" />,
    title: 'Compliance Without the Spreadsheet',
    desc: 'IOLTA-compliant trust ledgers and jurisdiction-aware deadline tracking replace manual reconciliation with a system that flags problems before they happen.',
  },
  {
    num: '04',
    icon: <Zap className="v-ico" />,
    title: 'Built for Billable Time',
    desc: 'From stopwatch time entry to auto-generated invoices, every workflow is measured against one goal: getting attorneys back to billable work faster.',
  },
];

const TICKER_STATS = [
  { num: '7', txt: 'Core Modules in One Platform' },
  { num: '15min', txt: 'JWT Access Token Lifetime' },
  { num: '50MB', txt: 'Per-File Secure Upload Limit' },
  { num: '99.9%', txt: 'Target Platform Uptime' },
];

const ROADMAP = [
  {
    year: '2024',
    title: 'Core Practice Management Launch',
    d: 'Shipped client intake, case management, document vault, and role-based access — the foundation every other module builds on.',
    badge: 'Phase 1 — Core',
    stats: 'Modules: 4 shipped',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Legal practice management launch',
    vector: <Database className="roadmap-luxury-infographic-vector" />,
  },
  {
    year: '2025',
    title: 'Billing, Trust Accounting & Calendar',
    d: 'Added time tracking, automated invoicing, Stripe/Razorpay payments, and a shared calendar with statutory deadline reminders.',
    badge: 'Phase 2–3 — Finance & Ops',
    stats: 'Modules: 7 shipped',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Billing and trust accounting',
    vector: <Cpu className="roadmap-luxury-infographic-vector" />,
  },
  {
    year: '2026',
    title: 'Analytics & AI-Assisted Workflows',
    d: 'Rolling out a custom report builder, predictive case-outcome scoring, and smart document classification across the platform.',
    badge: 'Phase 4–5 — Intelligence',
    stats: 'Reports: Fully configurable',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Analytics and AI workflows',
    vector: <Globe className="roadmap-luxury-infographic-vector" />,
  },
];

const TEAM = [
  {
    n: 'Aanya Kapoor',
    r: 'Head of Product, Legal Ops',
    o: 'Former Practice Manager, 40-attorney firm',
    b: 'Shapes every workflow around how case teams actually work day to day, not how a spec sheet imagines they should.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    n: 'Daniel Osei',
    r: 'Lead Security Architect',
    o: 'Built RBAC systems for fintech & healthcare',
    b: 'Owns the JWT auth flow, encryption standards, and audit logging that keep privileged case data where it belongs.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    n: 'Priya Raman',
    r: 'Director of Client Success',
    o: 'Onboarded 80+ law firms to legal-tech tools',
    b: "Runs the onboarding process that gets a firm's full case history migrated and staff trained inside two weeks.",
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  },
];

const TRUST_LOGOS = [
  { name: 'Deloitte', img: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Deloitte_Logo.png' },
  { name: 'KPMG', img: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/KPMG_logo.svg' },
  { name: 'PwC', img: 'https://upload.wikimedia.org/wikipedia/commons/0/05/PricewaterhouseCoopers_Logo.svg' },
  { name: 'EY', img: 'https://upload.wikimedia.org/wikipedia/commons/3/34/EY_logo_2019.svg' },
  { name: 'McKinsey', img: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McKinsey_and_Company_logo.svg' },
];

export default function AboutUs() {
  const [searchTerm, setSearchTerm] = useState("");

  const dynamicFadeUp = {
    hidden: { opacity: 0, y: 35, scale: 0.99 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const filteredValues = VALUES.filter((item) =>
    (item.title + " " + item.desc).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRoadmap = ROADMAP.filter((item) =>
    (item.title + " " + item.d).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTeam = TEAM.filter((item) =>
    (item.n + " " + item.r + " " + item.b).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const noResults =
    searchTerm &&
    filteredValues.length === 0 &&
    filteredRoadmap.length === 0 &&
    filteredTeam.length === 0;

  return (
    <div className="premium-about-canvas">
      {/* 1. HERO BANNER */}
      <section className="res-hero-banner about-hero-banner">
        <div className="res-hero-bg-overlay" />
        <div className="premium-about-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center-alignment hero-text-block"
          >
            <div className="roadmap-micro-tag-badge center-tag mb-4">
              <Command className="w-3.5 h-3.5 mr-1.5" />
              <span>WHO WE ARE</span>
            </div>
            <h1 className="hero-main-title text-center">
              Built by people who managed cases before they wrote code for them.
            </h1>
            <p className="section-sub-heading-center">
              Tech Legal CRM exists because spreadsheets, email threads, and four
              disconnected tools were never going to scale with a growing firm.
            </p>
            <div className="res-search-container mt-8">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search our story, team, or platform milestones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {noResults && (
                <div className="about-no-results">No matching results found.</div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="about-trust-bar-section">
        <div className="premium-about-container">
          <p className="trust-bar-label">Trusted by teams at</p>
          <div className="trust-logos-row">
            {TRUST_LOGOS.map((logo) => (
              <img key={logo.name} src={logo.img} alt={logo.name} className="trust-logo-img" />
            ))}
          </div>
        </div>
      </section>

      {/* 2. METRIC TICKER */}
      <section className="premium-ticker-section">
        <div className="premium-about-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={staggerContainer}
            className="ticker-grid-framework"
          >
            {TICKER_STATS.map((stat, i) => (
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

      {/* 3. THESIS STATEMENT — with image */}
      <section className="premium-thesis-section">
        <div className="premium-about-container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={dynamicFadeUp}
            className="thesis-split-grid"
          >
            <div className="thesis-left-header">
              <div className="thesis-caps-badge">THE PROBLEM WE SAW</div>
              <h2 className="thesis-main-heading">
                Most firms run on four tools that were never built to talk to each other.
              </h2>
              <div className="thesis-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=700&q=80"
                  alt="Team collaboration in a law firm"
                />
                <div className="thesis-img-caption">
                  <span>Real firms. Real workflows.</span>
                </div>
              </div>
            </div>
            <div className="thesis-right-description">
              <div className="thesis-quote-border-bracket" />
              <p className="thesis-heavy-p">
                A client's intake form lives in one inbox, their documents in a shared
                drive, their invoices in accounting software, and their hearing dates
                in someone's personal calendar. Nothing updates the others.
              </p>
              <p className="thesis-light-p">
                We built one system of record instead — client, case, document, and
                invoice all tied together, so a status change in one place is visible
                everywhere it matters, to exactly the people who should see it.
              </p>

              <div className="thesis-mini-image-grid">
                <div className="thesis-mini-img-card">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
                    alt="Secure document handling"
                  />
                  <span>Document Vault</span>
                </div>
                <div className="thesis-mini-img-card">
                  <img
                    src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=300&q=80"
                    alt="Billing and invoicing"
                  />
                  <span>Smart Billing</span>
                </div>
                <div className="thesis-mini-img-card">
                  <img
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=300&q=80"
                    alt="Team access control"
                  />
                  <span>Role Access</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. CORE VALUES — FLIP CARDS */}
      <section className="premium-pillars-section">
        <div className="premium-about-container">
          <div className="section-center-head-block text-center-alignment">
            <span className="section-mini-tag center-tag">HOW WE BUILD</span>
            <h2 className="thesis-main-heading text-center">The principles behind every module.</h2>
            <p className="section-sub-heading-center">
              Hover over a card to see how each principle shows up in the actual product.
            </p>
          </div>

          {filteredValues.length === 0 ? (
            <p className="about-empty-state">No matching values found.</p>
          ) : (
            <div className="pillars-flipping-matrix-grid">
              {filteredValues.map((val, idx) => (
                <div key={idx} className="flip-card-3d-wrapper">
                  <div className="flip-card-inner-engine">
                    <div className="flip-card-front-slate">
                      <div className="front-top-flex">
                        <div className="front-luxury-icon-box">{val.icon}</div>
                        <span className="front-matrix-counter">{val.num}</span>
                      </div>
                      <h4 className="pillar-card-headline-text-center">{val.title}</h4>
                      <div className="front-interactive-hint">
                        <span>See it in practice</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1 inline" />
                      </div>
                      <div className="front-bottom-accent-bar" />
                    </div>

                    <div className="flip-card-back-slate">
                      <div className="back-ambient-glow" />
                      <span className="back-matrix-counter-watermark">{val.num}</span>
                      <h4 className="back-card-title">{val.title}</h4>
                      <p className="pillar-card-body-description-center">{val.desc}</p>
                      <div className="back-status-node">
                        <span className="back-pulse-indicator" /> In every module
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FULL-WIDTH OFFICE IMAGE BREAK */}
      <section className="about-full-image-break">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
          alt="Modern law firm office"
          className="about-full-break-img"
        />
        <div className="about-full-break-overlay">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="about-full-break-text"
          >
            <p>"One platform. Every case. Every person who touches it."</p>
            <span>— Core product philosophy, Day 1</span>
          </motion.div>
        </div>
      </section>

      {/* 5. ROADMAP TIMELINE — with real images */}
      <section className="premium-roadmap-section">
        <div className="premium-roadmap-mesh-overlay" />
        <div className="premium-roadmap-radial-glow" />

        <div className="premium-about-container">
          <div className="section-center-head-block text-center-alignment">
            <div className="roadmap-micro-tag-badge center-tag">
              <Layers className="w-3.5 h-3.5 mr-1.5 text-blue-600" />
              <span>HOW WE GOT HERE</span>
            </div>
            <h2 className="thesis-main-heading text-center">Built one module at a time.</h2>
            <p className="section-sub-heading-center">
              Every release answered a problem a real firm brought to us first.
            </p>
          </div>

          {filteredRoadmap.length === 0 ? (
            <p className="about-empty-state">No matching milestones found.</p>
          ) : (
            <div className="roadmap-axis-wrapper">
              <div className="roadmap-center-spinal-line">
                <div className="spinal-liquid-laser-pulse" />
              </div>

              {filteredRoadmap.map((node, i) => (
                <div key={i} className={`roadmap-node-row-card ${i % 2 === 0 ? 'align-node-left' : 'align-node-right'}`}>
                  <div className="roadmap-pulse-anchor-node">
                    <div className="anchor-inner-core" />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, y: 30 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    className="roadmap-inner-payload-card group"
                  >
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

                  <motion.div
                    initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, scale: 0.96 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.85, ease: 'easeOut', delay: 0.08 }}
                    whileHover={{ scale: 1.03 }}
                    className="roadmap-blank-side-image-luxury-panel"
                  >
                    <div className="blank-side-outer-ring">
                      <div className="roadmap-real-image-frame">
                        <img src={node.image} alt={node.imageAlt} className="roadmap-real-img" />
                        <div className="roadmap-img-overlay">
                          <div className="roadmap-img-badge">
                            {node.vector}
                            <span>{node.year} RELEASE</span>
                          </div>
                        </div>
                        <div className="canvas-tech-corner-marker marker-tl" />
                        <div className="canvas-tech-corner-marker marker-br" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. TEAM CAROUSEL — with real photos */}
      <section className="premium-team-section">
        <div className="premium-about-container">
          <div className="section-center-head-block text-center-alignment">
            <span className="section-mini-tag center-tag">THE TEAM</span>
            <h2 className="thesis-main-heading text-center">People who've sat where you sit.</h2>
            <p className="section-sub-heading-center">
              Practice managers, security engineers, and onboarding specialists who've
              worked inside firms like yours.
            </p>
          </div>

          {filteredTeam.length === 0 ? (
            <p className="about-empty-state">No matching team members found.</p>
          ) : (
            <div className="team-carousel-viewport-wrapper">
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

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
                }}
                id="team-luxury-slider-grid"
                className="team-luxury-slider-scroll-track"
              >
                {filteredTeam.map((leader, i) => (
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 16 } },
                    }}
                    key={i}
                    className="team-premium-profile-card group"
                  >
                    <div className="profile-top-abstract-image-frame">
                      <img src={leader.photo} alt={leader.n} className="team-real-photo" />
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
          )}
        </div>
      </section>

     
    </div>
  );
}