import { motion } from 'framer-motion';
import { ArrowRight, Play, Users2, ShieldCheck, Zap, ChevronRight } from 'lucide-react';
import heroBanner from "../../assets/hero-tech-bg-vectors.png";
import { useAuthModal } from '../../context/AuthModalContext';
import './Hero.css';

const visualCards = [
  {
    title: "Real-Time Automation Efficiency",
    value: "99.4%",
    metric: "+12.3% upper boundary log",
    desc: "Agentic pipelines routing inbound client queries instantly.",
    icon: <Zap className="metric-icon-element" style={{ color: '#7c3aed' }} />,
    delay: 0.2
  },
  {
    title: "Active Enterprise Integrity Checks",
    value: "24M+",
    metric: "Zero clearance latency anomalies",
    desc: "Asynchronous conflict validation algorithms mapping nodes.",
    icon: <ShieldCheck className="metric-icon-element" style={{ color: '#5b21b6' }} />,
    delay: 0.3
  },
  {
    title: "Firms Scaled Globally",
    value: "70K+",
    metric: "Verified structural active modules",
    desc: "High-volume litigation portfolios running concurrent matrix tracks.",
    icon: <Users2 className="metric-icon-element" style={{ color: '#a855f7' }} />,
    delay: 0.4
  }
];

export default function Hero() {
  const { openAuthModal } = useAuthModal();

  const handleBookDemo = () => {
    // Scroll to contact section or open demo modal
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/contact-us';
    }
  };

  const handleFreeTrial = () => {
    // Register page pe redirect karne ke bajaye, seedha Login modal
    // ko "signup" mode me kholte hain — same Login modal jo Navbar
    // "Sign In" bhi use karta hai.
    openAuthModal('signup', 'user');
  };

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      <div className="tech-bg-overlay" />
      <div className="radial-vignette" />

      {/* Animated grid mesh */}
      <div className="hero-grid-mesh" />

      {/* Ambient glows */}
      <div className="hero-glow hero-glow--tl" />
      <div className="hero-glow hero-glow--br" />

      <div className="hero-container">

        {/* ── PILL BADGE ── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hero-badge-pill"
        >
          <span className="hero-badge-dot" />
          AI-Powered Legal Practice Management
          <ChevronRight size={13} />
        </motion.div>

        {/* ── HEADLINE ── */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="hero-title"
        >
          Manage Your Entire<br />
          Legal Practice With{' '}
          <span className="font-serif-premium italic title-italic-accent">
            AI Powered
          </span>
          <br />
          <span className="hero-title-gradient">LegalTech CRM</span>
        </motion.h1>

        {/* ── SUBTITLE ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hero-subtitle"
        >
          Unify case management, client communication, AI document drafting,
          court scheduling, billing, and team collaboration — all in one
          secure, high-throughput platform built for modern legal practice.
        </motion.p>

        {/* ── CTA BUTTONS ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="hero-buttons"
        >
          {/* Book Demo */}
          <button
            className="btn-primary-pill"
            onClick={handleBookDemo}
            aria-label="Book a product demo"
          >
            <span className="btn-icon-wrap">
              <Play size={14} fill="white" />
            </span>
            Book Demo
            <ArrowRight className="arrow" />
          </button>

          {/* Start Free Trial */}
          <button
            className="btn-secondary-pill"
            onClick={handleFreeTrial}
            aria-label="Start your free trial"
          >
            Start Free Trial
            <ArrowRight className="arrow arrow-dark" />
          </button>
        </motion.div>

        {/* ── TRUST LINE ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="hero-trust-line"
        >
          <span className="trust-avatars">
            {['A','B','C','D'].map((l, i) => (
              <span key={i} className="trust-avatar" style={{ zIndex: 4 - i }}>{l}</span>
            ))}
          </span>
          <span className="trust-text">
            Trusted by <strong>70,000+</strong> legal professionals across 40+ countries
          </span>
        </motion.div>

        {/* ── METRIC CARDS ── */}
        <div className="metrics-showcase-wrapper">
          <div className="metrics-cards-grid">
            {visualCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: card.delay }}
                whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(91,33,182,0.15)" }}
                className="premium-metric-card"
              >
                <div className="metric-card-header">
                  <div className="metric-icon-box">
                    {card.icon}
                  </div>
                  <span className="live-pulse-tag">
                    <span className="pulse-dot" /> Live Map
                  </span>
                </div>

                <div className="metric-value-block">
                  <h3 className="metric-large-value">{card.value}</h3>
                  <span className="metric-sub-percentage">{card.metric}</span>
                </div>

                <div className="metric-footer-text">
                  <h4 className="metric-card-title">{card.title}</h4>
                  <p className="metric-card-desc">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}