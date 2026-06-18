import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Users2, ShieldCheck, Zap } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  // Premium Enterprise Showcases - Replacing the old simulator console layout completely
  const visualCards = [
    {
      title: "Real-Time Automation Efficiency",
      value: "99.4%",
      metric: "+12.3% upper boundary log",
      desc: "Agentic pipelines routing inbound client queries instantly.",
      icon: <Zap className="metric-icon-element text-blue-600" />,
      delay: 0.2
    },
    {
      title: "Active Enterprise Integrity Checks",
      value: "24M+",
      metric: "Zero clearance latency anomalies",
      desc: "Asynchronous conflict validation algorithms mapping nodes.",
      icon: <ShieldCheck className="metric-icon-element text-indigo-600" />,
      delay: 0.3
    },
    {
      title: "Firms Scaled Globally",
      value: "70K+",
      metric: "Verified structural active modules",
      desc: "High-volume litigation portfolios running concurrent matrix tracks.",
      icon: <Users2 className="metric-icon-element text-sky-600" />,
      delay: 0.4
    }
  ];

  return (
    <section className="hero-section">
      {/* Enhanced Contrast Technical Background Texture Overlay */}
      <div className="tech-bg-overlay" />
      <div className="radial-vignette" />

      <div className="hero-container">
        {/* Dynamic Mobile Responsive Typography Structure (Kept exactly same) */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-title"
        >
          The <span className="font-serif-premium italic title-italic-accent">agentic</span> infrastructure <br /> for high-volume law.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hero-subtitle"
        >
          Unify decoupled records into an asynchronous platform of action. TechCRM orchestrates distributed databases, dynamic case routing layers, and LLM-driven intelligence checks onto a single, high-throughput secure layer.
        </motion.p>

        {/* Action Button Array (Kept exactly same) */}
        <div className="hero-buttons">
          <button className="btn-secondary-pill">Review API Specs</button>
          <button className="btn-primary-pill">
            Deploy Architecture Engine <ArrowRight className="arrow" />
          </button>
        </div>

        {/* 🔥 NEW UPGRADED PREMIUM INTERFACE SHOWCASE (Replaced old console sandbox) */}
        <div className="metrics-showcase-wrapper">
          <div className="metrics-cards-grid">
            {visualCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: card.delay }}
                whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(0,0,0,0.08)" }}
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