import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, FileText, CheckCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import './Features.css';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  // Mapped configuration matching Screenshot 2026-06-18 115950.png
  const segments = [
    { 
      title: 'Automate the noise', 
      tagline: 'Built for structured agentic case management.', 
      desc: 'With agentic workflows and next-generation AI actions and insights, you can free your team from low-value tasks.',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      bullets: ['Automated milestone discovery triggers', 'Unified validation error logs'] 
    },
    { 
      title: 'Real-time performance metrics', 
      tagline: 'A centralized single source of truth matrix.', 
      desc: 'Our robust analytics engine provides a single source of truth for all your data and unlimited ways to filter it.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      bullets: ['Predictive matter cycle tracking', 'Custom management layout sheets'] 
    }
  ];

  return (
    <div className="features-wrapper">
      
      {/* Blueprint Dark Header Band - Reference Screenshot 2026-06-18 115950.png */}
      <section className="dark-grid-strip">
        <div className="grid-overlay" />
        <div className="strip-content">
          <h2 className="strip-heading">
            Trade in your <span className="strikethrough text-slate-500">system of record</span> <br />
            for a <span className="underline-accent">platform of action</span>.
          </h2>
          <div className="toggle-badge-dock">
            <span className="badge-label-dim">System of Record</span>
            <div className="active-badge-slider">
              Platform of Action <ArrowRight className="w-3.5 h-3.5" />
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

          {/* Sub Tab Navigation Array */}
          <div className="features-tab-bar">
            {segments.map((item, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`tab-btn-pill ${activeTab === idx ? 'tab-active' : 'tab-inactive'}`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Active Canvas Frame Card View Block */}
          <div className="active-card-frame">
            <div className="card-frame-grid">
              
              <div className="card-text-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <span className="panel-tagline-text">{segments[activeTab].tagline}</span>
                    <h4 className="panel-main-title">{segments[activeTab].title}</h4>
                    <p className="panel-desc-para">{segments[activeTab].desc}</p>
                    
                    <ul className="panel-bullet-list">
                      {segments[activeTab].bullets.map((b, bIdx) => (
                        <li key={bIdx} className="bullet-item">
                          <CheckCircle className="bullet-check-icon" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dynamic Frame Type: Cropped Image Box Frame with Glass Overlay */}
              <div className="card-media-panel">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="media-frame-container"
                  >
                    <img src={segments[activeTab].img} alt="Platform Layout" className="frame-image" />
                    <div className="glass-card-overlay">
                      <div className="overlay-header">
                        <Zap className="overlay-icon" />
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