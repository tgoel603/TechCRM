import React from 'react';
import { Activity } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-container">
        
        {/* Footer Top Matrix Grid Panel - Reference Screenshot 2026-06-18 120044.jpg */}
        <div className="footer-links-grid">
          <div className="brand-identity-column">
            <div className="footer-logo-row">
              <div className="footer-logo-square">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="footer-logo-title">LITIFY</span>
            </div>
            <p className="brand-pitch-text">
              The premier enterprise configuration framework driving scalable modern technical legal systems natively.
            </p>
          </div>

          {[
            { header: 'Product', routes: ['Litify Platform', 'Plaintiff Practice', 'Insurance Defense Case Management'] },
            { header: 'Resources', routes: ['Services Architecture', 'Community Network', 'System Status'] },
            { header: 'Company', routes: ['About Strategy', 'Team Matrix', 'Contact Center'] }
          ].map((col, idx) => (
            <div key={idx} className="links-column">
              <h4 className="column-header-title">{col.header}</h4>
              <ul className="routes-list">
                {col.routes.map((route, rIdx) => (
                  <li key={rIdx} className="route-link-item">{route}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom Bar Row */}
        <div className="footer-bottom-bar">
          <div className="legal-links-group">
            <span>&copy; {new Date().getFullYear()} Litify, LLC. All Rights Reserved.</span>
            <span className="interactive-legal-span">Privacy Policy</span>
            <span className="interactive-legal-span">CA Notice at Collection</span>
          </div>

          {/* Explicit stable raw vector inline tags bypassing external dependency clashing */}
          <div className="socials-group">
            <a href="#linkedin" className="social-vector-anchor">
              <svg className="vector-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#twitter" className="social-vector-anchor">
              <svg className="vector-icon" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}