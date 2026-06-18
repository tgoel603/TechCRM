import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ArrowUp, Terminal, Cpu, Sparkles, Globe2, ChevronRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (name) => {
    console.log(`Routing instantiation sequence triggered for asset node: ${name}`);
  };

  // Structured multi-column directory matrix layout
  const footerMatrix = [
    { 
      header: 'Product Core', 
      routes: ['Litify Platform', 'Plaintiff Practice', 'Insurance Defense Management', 'AI Document Extraction'],
      colors: 'text-emerald-400'
    },
    { 
      header: 'Infrastructure', 
      routes: ['Services Architecture', 'Asynchronous Sync Maps', 'System Cluster Status', 'API Specifications'],
      colors: 'text-blue-400'
    },
    { 
      header: 'Governance', 
      routes: ['About Strategy', 'Team Matrix Operations', 'Technical Contact Center', 'Security Compliance'],
      colors: 'text-purple-400'
    }
  ];

  return (
    <footer className="app-footer">
      {/* Hyper-Premium Dynamic Ambient Vectors */}
      <div className="footer-mesh-grid-overlay" />
      <div className="footer-radial-ambient-vignette" />
      <div className="footer-glowing-flare flare-cyan" />
      <div className="footer-glowing-flare flare-purple" />

      {/* Background Interactive Tech Node Floating Badges */}
      <div className="footer-floating-wireframe wireframe-left">
        <Terminal className="w-3.5 h-3.5 text-cyan-400/20" />
        <span className="font-mono text-[9px] text-cyan-400/20">CLUSTER_SECURE_NODE_OK</span>
      </div>
      <div className="footer-floating-wireframe wireframe-right">
        <Cpu className="w-3.5 h-3.5 text-purple-400/20" />
        <span className="font-mono text-[9px] text-purple-400/20">METADATA_STREAM_ACK</span>
      </div>

      <div className="footer-container">
        
        {/* Footer Top Matrix Grid Panel */}
        <div className="footer-links-grid">
          
          <div className="brand-identity-column">
            <div className="footer-logo-row" onClick={() => handleLinkClick('Homepage Brand Root')}>
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 180 }} 
                transition={{ duration: 0.4 }} 
                className="footer-logo-square-glowing"
              >
                <Activity className="w-4 h-4 text-white" />
              </motion.div>
              <span className="footer-logo-title">LITIFY<span className="footer-logo-accent">|crm</span></span>
            </div>
            
            <p className="brand-pitch-text">
              The premier enterprise configuration framework driving scalable, asynchronous legal automation pipelines natively across secure network clusters.
            </p>
            
            {/* System Status Quick Indicator (Now fully clickable sandbox node) */}
            <div className="system-status-pill-premium shadow-2xl" onClick={() => handleLinkClick('Network Health Cluster Subpanel')}>
              <span className="pulse-beacon-ring" />
              <span className="status-ping-text">Node Clusters: <span className="text-emerald-400 font-bold">100% Operational</span></span>
              <ChevronRight className="w-3 h-3 text-slate-500 ml-1" />
            </div>
          </div>

          {footerMatrix.map((col, idx) => (
            <div key={idx} className="links-column">
              <h4 className={`column-header-title-premium ${col.colors}`}>{col.header}</h4>
              <ul className="routes-list-premium">
                {col.routes.map((route, rIdx) => (
                  <motion.li 
                    whileHover={{ x: 6, color: '#ffffff' }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    key={rIdx} 
                    className="route-link-item-premium"
                    onClick={() => handleLinkClick(route)}
                  >
                    <span className="link-hover-dot-indicator" />
                    <span>{route}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom Bar Row */}
        <div className="footer-bottom-bar">
          <div className="legal-links-group">
            <span className="copyright-string">&copy; {new Date().getFullYear()} Litify, LLC. All Rights Reserved.</span>
            <span className="interactive-legal-span" onClick={() => handleLinkClick('Privacy Framework')}>Privacy Framework</span>
            <span className="interactive-legal-span" onClick={() => handleLinkClick('CA Notice')}>CA Notice at Collection</span>
            <span className="interactive-legal-span" onClick={() => handleLinkClick('Terms of Deployment')}>Terms of Deployment</span>
          </div>

          {/* Enhanced Fully Loaded Social Vector Anchor Row + Utility Dock */}
          <div className="socials-and-utility-group">
            <div className="socials-group-premium">
              {/* LinkedIn */}
              <motion.button whileHover={{ y: -3, color: '#0a66c2' }} onClick={() => handleLinkClick('LinkedIn Link')} className="social-vector-btn" aria-label="LinkedIn">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </motion.button>
              
              {/* X / Twitter */}
              <motion.button whileHover={{ y: -3, color: '#ffffff' }} onClick={() => handleLinkClick('X/Twitter Link')} className="social-vector-btn" aria-label="Twitter">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </motion.button>

              {/* GitHub */}
              <motion.button whileHover={{ y: -3, color: '#24292e' }} onClick={() => handleLinkClick('GitHub Link')} className="social-vector-btn" aria-label="GitHub">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 3.513 1.305 4.372.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </motion.button>

              {/* YouTube */}
              <motion.button whileHover={{ y: -3, color: '#ff0000' }} onClick={() => handleLinkClick('YouTube Link')} className="social-vector-btn" aria-label="YouTube">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.136z"/></svg>
              </motion.button>

              {/* Discord */}
              <motion.button whileHover={{ y: -3, color: '#5865f2' }} onClick={() => handleLinkClick('Discord Link')} className="social-vector-btn" aria-label="Discord">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.074 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.01-.09-.024-.111a13.994 13.994 0 0 1-1.875-.894.075.075 0 0 1-.008-.124c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.197.373.292a.075.075 0 0 1-.006.124 14.114 14.114 0 0 1-1.875.894.075.075 0 0 1-.024.111c.352.7.764 1.365 1.226 1.994.023.031.054.041.084.028a19.839 19.9 0 0 0 6.002-3.03.077.074 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z"/></svg>
              </motion.button>
            </div>

            <div className="divider-vertical-line" />

            {/* Premium Scroll Top Button */}
            <motion.button 
              whileHover={{ y: -4, backgroundColor: '#2563eb', borderColor: '#2563eb' }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="btn-scroll-top-premium"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 scroll-arrow-element" />
            </motion.button>
          </div>
        </div>

      </div>
    </footer>
  );
}