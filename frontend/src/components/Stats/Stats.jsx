import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, ShieldAlert, Scale, ArrowUpRight, Sparkles } from 'lucide-react';
import './Stats.css';

export default function Stats() {
  const [activeFilter, setActiveFilter] = useState('All');

  const streams = [
    { 
      name: 'Plaintiff Practice Management', 
      group: 'Firms', 
      type: 'High Volume Ops', 
      icon: <Scale />,
      img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
      desc: 'Accelerate litigation data loops and scale file distribution vectors smoothly.',
      accentClass: 'theme-emerald',
      glowColor: 'rgba(16, 185, 129, 0.25)',
      badge: '99.4% Efficiency'
    },
    { 
      name: 'Corporate Legal Departments', 
      group: 'Enterprise', 
      type: 'In-House Scalability', 
      icon: <LayoutGrid />,
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      desc: 'Centralize outside spend metrics and maintain entity hierarchy matrices natively.',
      accentClass: 'theme-purple',
      glowColor: 'rgba(147, 51, 234, 0.25)',
      badge: '24M+ Audit Logs'
    },
    { 
      name: 'Insurance Defense Track', 
      group: 'Firms', 
      type: 'LEDES Billing Audits', 
      icon: <ShieldAlert />,
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
      desc: 'Eliminate transactional collection leakage and protect firm balance sheets safely.',
      accentClass: 'theme-amber',
      glowColor: 'rgba(245, 158, 11, 0.25)',
      badge: 'Zero Latency'
    }
  ];

  const displayedStreams = activeFilter === 'All' ? streams : streams.filter(s => s.group === activeFilter);

  return (
    <section className="stats-section">
      <div className="stats-vignette-light" />
      <div className="stats-cyber-mesh" />
      
      <div className="stats-container">
        
        {/* Solutions Centered Header Grid Layout */}
        <div className="stats-filter-row">
          <div className="filter-text-group">
            <div className="inline-pill-sparkle">
              <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
              <span>Architectural Map</span>
            </div>
            <h2 className="filter-section-title">
              Solutions built for <span className="font-serif-premium italic title-accent-serif text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">every</span> legal team
            </h2>
          </div>

          {/* Centered Pill Navigation Switch */}
          <div className="filter-pill-dock-centered shadow-xl">
            {['All', 'Firms', 'Enterprise'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`filter-pill-btn ${activeFilter === cat ? 'filter-active' : 'filter-inactive'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Card Mapping Render with AnimatePresence */}
        <motion.div layout className="streams-grid">
          <AnimatePresence mode="popLayout">
            {displayedStreams.map((item, idx) => (
              <motion.div 
                key={item.name}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                className={`stream-card group ${item.accentClass}`}
                style={{ '--card-glow': item.glowColor }}
              >
                {/* Image Frame Container */}
                <div className="card-image-frame">
                  <img src={item.img} alt={item.name} className="card-background-img" />
                  <div className="image-dark-overlay" />
                  
                  {/* Floating Performance Data Tag over Image */}
                  <div className="glass-performance-tag">
                    {item.badge}
                  </div>

                  <div className="stream-card-icon-wrapper">
                    {React.cloneElement(item.icon, { className: 'stream-card-icon' })}
                  </div>
                </div>

                <div className="card-content-panel">
                  <span className="stream-meta-tag">{item.type}</span>
                  <h3 className="stream-main-title">{item.name}</h3>
                  <p className="stream-card-description">{item.desc}</p>
                </div>

                <div className="card-bottom-action">
                  <span className="action-call-text">Deploy Solution Module</span>
                  <div className="arrow-box-circle">
                    <ArrowUpRight className="action-arrow-icon" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}