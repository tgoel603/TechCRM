import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUp, ShieldCheck, HeartHandshake, PhoneCall, HelpCircle } from 'lucide-react';
import logo from "../../assets/ASL-Legaltech-CRM.png";
import './Footer.css';

export default function Footer() {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Structured client-friendly menu directory matching Navbar routing
  const footerMatrix = [
    { 
      header: 'Explore Features', 
      links: [
        { label: 'Individual Advocates', path: '/solutions/individual-advocates' },
        { label: 'Law Firms', path: '/solutions/law-firms' },
        { label: 'Corporate Legal ', path: '/solutions/corporate-legal-teams' },
        { label: 'Legal Consultants', path: '/solutions/legal-consultants' },
        { label: 'Government Panels', path: '/solutions/government-panels' },
        { label: 'Legal Startups', path: '/solutions/legal-startups' },

      ]
    },
    { 
      header: 'Our Company', 
      links: [
        { label: 'About Us', path: '/about-us' },
        { label: 'Helpful Resources', path: '/resources' },
        { label: 'Contact Support', path: '/contact-us' },
         { label: 'Pricing', path: '/princing' },
        { label: 'Solutions', path: '/services' },
       
        
      ]
    }
  ];

  return (
    <footer className="app-footer">
      {/* Premium Ambient Background Accents */}
      <div className="footer-mesh-grid-overlay" />
      <div className="footer-radial-ambient-vignette" />
      <div className="footer-glowing-flare flare-purple" />
      <div className="footer-glowing-flare flare-lavender" />

      {/* Trust & Reassurance Floating Badges */}
     

      <div className="footer-container">
        
        {/* Main Links Grid */}
        <div className="footer-links-grid">
          
          {/* Brand Identity Pillar */}
          <div className="brand-identity-column">
            <Link to="/" onClick={scrollToTop} className="footer-logo-row">
              <motion.img
                src={logo}
                alt="ASL LegalTech CRM"
                className="footer-brand-logo"
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.25 }}
              />
            </Link>
            
            <p className="brand-pitch-text">
              Making modern legal operations simple. We provide law firms and their clients with a beautifully clear workspace to manage matters, sign files, and track progress without friction.
            </p>
            
            {/* Live Infrastructure Status Button — Functional and Redirects to Contact */}
            <div className="system-status-pill-premium shadow-2xl" onClick={() => navigate('/contact-us')}>
              <span className="pulse-beacon-ring" />
              <span className="status-ping-text">System Status: <span className="status-highlight">100% Secure & Live</span></span>
              <PhoneCall className="w-3 h-3 text-purple-300 ml-1 ml-auto-mobile" />
            </div>
          </div>

          {/* Dynamic Link Directory Matrices */}
          {footerMatrix.map((col, idx) => (
            <div key={idx} className="links-column">
              <h4 className="column-header-title-premium">{col.header}</h4>
              <ul className="routes-list-premium">
                {col.links.map((link, rIdx) => (
                  <motion.li 
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    key={rIdx} 
                    className="route-link-item-premium"
                  >
                    <Link to={link.path} onClick={scrollToTop} className="clean-footer-router-link">
                      <span className="link-hover-dot-indicator" />
                      <span>{link.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}

          {/* Direct Rapid Contact Card */}
          <div className="links-column contact-shortcut-column">
            <h4 className="column-header-title-premium">Need Assistance?</h4>
            <p className="shortcut-desc">Have questions about how LegalTech CRM works? Our advisory team is here to guide you step-by-step.</p>
            <button type="button" className="footer-shortcut-cta" onClick={() => { navigate('/contact-us'); scrollToTop(); }}>
              <HelpCircle size={16} />
              Talk to a Legal Tech Expert
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="legal-links-group">
            <span className="copyright-string">&copy; {new Date().getFullYear()} ASL LegalTech CRM. All Rights Reserved.</span>
            </div>

          {/* Social Icons Stack + Smooth Scroll Top Dock */}
          <div className="socials-and-utility-group">
            <div className="socials-group-premium">
              {/* LinkedIn */}
              <motion.a href="https://linkedin.com" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} className="social-vector-btn" aria-label="LinkedIn">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </motion.a>
              
              {/* X / Twitter */}
              <motion.a href="https://x.com" target="_blank" rel="noreferrer" whileHover={{ y: -3 }} className="social-vector-btn" aria-label="Twitter">
                <svg className="vector-icon" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </motion.a>
            </div>

            <div className="divider-vertical-line" />

            {/* Scroll Top Element */}
            <motion.button 
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="btn-scroll-top-premium"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4 scroll-arrow-element" />
            </motion.button>
          </div>
        </div>

      </div>
    </footer>
  );
}