import React, { useState } from 'react';
import { LayoutGrid, ShieldAlert, Scale, ArrowUpRight } from 'lucide-react';
import './Stats.css';

export default function Stats() {
  const [activeFilter, setActiveFilter] = useState('All');

  // Mapped from Screenshot 2026-06-18 120008.png solutions array
  const streams = [
    { name: 'Plaintiff Practice Management', group: 'Firms', type: 'High Volume Ops', icon: <Scale /> },
    { name: 'Corporate Legal Departments', group: 'Enterprise', type: 'In-House Scalability', icon: <LayoutGrid /> },
    { name: 'Insurance Defense Track', group: 'Firms', type: 'LEDES Billing Audits', icon: <ShieldAlert /> }
  ];

  const displayedStreams = activeFilter === 'All' ? streams : streams.filter(s => s.group === activeFilter);

  return (
    <section className="stats-section">
      <div className="stats-container">
        
        {/* Solutions Grid Filters Header */}
        <div className="stats-filter-row">
          <div className="filter-text-group">
            <span className="pill-tag-blue">Solutions Track</span>
            <h2 className="filter-section-title">Solutions built for <span className="font-serif-premium italic title-accent-serif">every</span> legal team</h2>
          </div>

          <div className="filter-pill-dock">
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

        {/* Dynamic Card Mapping Render */}
        <div className="streams-grid">
          {displayedStreams.map((item, idx) => (
            <div key={idx} className="stream-card group">
              <div className="card-top-block">
                <div className="stream-card-icon-wrapper">
                  {React.cloneElement(item.icon, { className: 'stream-card-icon' })}
                </div>
                <span className="stream-meta-tag">{item.type}</span>
                <h3 className="stream-main-title">{item.name}</h3>
              </div>

              <div className="card-bottom-action">
                <span>Deploy Solution Module</span>
                <ArrowUpRight className="action-arrow-icon" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}