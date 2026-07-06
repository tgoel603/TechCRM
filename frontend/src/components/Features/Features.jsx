import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Cpu,
  FileText,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  Video,
  Wallet,
  X,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Features.css';

const featureData = [
  {
    title: 'Case Management',
    shortText: 'Track every matter from intake to closure effortlessly',
    summary: 'Stay on top of deadlines, tasks, and case updates in one intelligent workspace.',
    description:
      'Never lose track of a file again. Move your legal cases forward smoothly with live timelines, automated reminders, and instant status updates that keep your entire legal team aligned.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Work Speed', value: '3x Faster' },
      { label: 'Tracking', value: '100% Live' }
    ],
    bullets: [
      'Simple, visual task boards for every single case',
      'Automatic deadline alerts so you never miss a court date',
      'Seamless handoffs between lawyers, paralegals, and clerks'
    ],
    
    accentColor: '#5B39A7'
  },
  {
    title: 'Client Portal',
    shortText: 'Give clients a premium, modern self-service portal',
    summary: 'Provide a secure, polished gateway for real-time updates and effortless uploads.',
    description:
      'Delight your clients with a transparent, easy-to-use dashboard. Clients can log in to view their case progress, upload documents securely, and communicate with you without endless emails.',
    image: 'https://images.unsplash.com/photo-1521791136066-848f2a48f8f3?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Availability', value: '24/7 Access' },
      { label: 'Client Trust', value: 'Excellent' }
    ],
    bullets: [
      'Encrypted client dashboard and activity timeline',
      'Instant document uploads with automatic notifications',
      'Self-service appointment scheduling built right in'
    ],
    
    accentColor: '#7C4DFF'
  },
  {
    title: 'AI Legal Assistant',
    shortText: 'Turn hours of reading into instant smart summaries',
    summary: 'Use advanced AI to summarize documents, draft files, and find info faster.',
    description:
      'Supercharge your firm with an intelligent AI built for legal work. Draft contract clauses, generate quick case summaries, and uncover critical answers grounded safely in your firm’s private records.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Drafting Time', value: '-80% Less' },
      { label: 'Search Speed', value: 'Instant' }
    ],
    bullets: [
      'Summarize massive PDFs and case notes instantly',
      'Generate high-quality first-draft responses in seconds',
      'Find similar past cases and arguments automatically'
    ],
    
    accentColor: '#8E24AA'
  },
  {
    title: 'Court Diary',
    shortText: 'Never miss a hearing, filing date, or deadline',
    summary: 'Keep your litigation calendar perfectly sharp and cross-team synchronized.',
    description:
      'Take the stress out of litigation scheduling. Organize all your upcoming hearings, filings, and meetings in a master legal calendar that updates your whole firm automatically.',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Missed Dates', value: '0%' },
      { label: 'Syncing', value: 'Real-time' }
    ],
    bullets: [
      'Timeline views specifically built for court procedures',
      'Smart SMS & Email alerts for critical upcoming dates',
      'Shared calendars that link directly to specific case files'
    ],
   
    accentColor: '#3F51B5'
  },
  {
    title: 'Billing & Invoicing',
    shortText: 'Create clear invoices and get paid much faster',
    summary: 'Bring your billable hours, invoices, and payments into one single system.',
    description:
      'Simplify your firm’s finances. Track hours accurately, generate clean professional invoices, and let clients pay easily online with complete transparency and trust accounting compliance.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Payout Speed', value: '2x Faster' },
      { label: 'Tracking', value: 'Automatic' }
    ],
    bullets: [
      'Turn logged time and completed tasks into invoices in one click',
      'Automatic payment reminders for outstanding client balances',
      'Compliant records for trust accounts and operational billing'
    ],
    
    accentColor: '#4A2E80'
  },
  {
    title: 'Document Vault',
    shortText: 'Securely store and search all contracts and evidence',
    summary: 'Keep files secure, organized, version-tracked, and fully searchable.',
    description:
      'Ditch the chaotic folders. Store sensitive court filings, dynamic contracts, and evidentiary documents in an ultra-secure vault featuring powerful search tools and strict team permission controls.',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Security', value: 'Bank-Grade' },
      { label: 'File Recovery', value: 'Instant' }
    ],
    bullets: [
      'Centralized, neat repository for all active and archived files',
      'Full version history—see exactly who changed what, and when',
      'Smart search filters to locate text inside documents instantly'
    ],
    
    accentColor: '#673AB7'
  },
  {
    title: 'Team Management',
    shortText: 'Organize workloads and track firm performance cleanly',
    summary: 'Assign matters, check team availability, and balance workloads easily.',
    description:
      'Run a more efficient, coordinated law practice. Visually distribute cases among your lawyers, track task progress, and quickly view your entire firm’s capacity from a single command center.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Team Alignment', value: 'Perfect' },
      { label: 'Deadlines Met', value: '+45%' }
    ],
    bullets: [
      'Assign case owners and managers with absolute precision',
      'Visual workload calendars to prevent lawyer burnout',
      'Firm-wide performance charts to track business growth'
    ],
    
    accentColor: '#4B0082'
  },
  {
    title: 'eSign Approvals',
    shortText: 'Collect digital signatures safely in minutes',
    summary: 'Send, track, and close documents legally with an easy workflow.',
    description:
      'Stop waiting days for signatures. Upload contracts, retainers, or notices, drop in your signature fields, and email them to clients for a secure, court-admissible electronic signature.',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Sign Time', value: 'Minutes' },
      { label: 'Legality', value: '100% Valid' }
    ],
    bullets: [
      'Send agreements out for signature directly from the client file',
      'Complete, secure audit trails detailing exact IP addresses and times',
      'Instant automated copy delivery to all signing parties upon completion'
    ],
   
    accentColor: '#9C27B0'
  },
  {
    title: 'Video Consultation',
    shortText: 'Meet clients over secure video from anywhere',
    summary: 'Launch virtual legal consultations that feel polished and private.',
    description:
      'Provide modern remote services. Start high-definition, secure video calls with clients directly from your browser—no clunky external software downloads required for you or your clients.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Video Quality', value: '1080p HD' },
      { label: 'Setup', value: '1-Click' }
    ],
    bullets: [
      'Schedule and launch virtual meetings in one simple click',
      'Type and save meeting notes directly linked to the client case file',
      'Secure, fully private data links protecting sensitive client talks'
    ],
   
    accentColor: '#512DA8'
  },
  {
    title: 'Legal Marketplace',
    shortText: 'Connect with vetted expert services instantly',
    summary: 'Access a trusted network for referrals, expert witnesses, and vendors.',
    description:
      'Expand what your firm can do. Instantly discover, reach out to, and collaborate with verified expert witnesses, specialized co-counsel, and trusted legal service providers right inside your network.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    stats: [
      { label: 'Vetted Experts', value: '500+' },
      { label: 'Matching', value: 'Smart AI' }
    ],
    bullets: [
      'Browse detailed profiles of verified legal professionals and experts',
      'Track external referrals and shared file histories flawlessly',
      'Scale up your firm’s capabilities without adding fixed payroll costs'
    ],
    
    accentColor: '#303F9F'
  }
];

const icons = [Briefcase, LayoutGrid, Cpu, CalendarDays, Wallet, FileText, Users, ShieldCheck, Video, Store];

export default function Features() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleContactScroll = () => {
    setSelectedFeature(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  return (
    <section className="features-section">
      {/* Background Decorative Elements */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />

      <div className="features-shell">
        {/* Intro Header */}
        <div className="features-intro">
          <motion.span 
            className="section-badge"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={14} />
            Smart Legal Technology
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Built for modern law firms that want <span className="text-gradient">speed, clarity, and control.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            LegalTech CRM brings every essential workflow into one intelligent workspace. Manage clients, 
            organize cases, track legal documents, and automate billing without friction. 
            <span className="tagline-highlight"> Smart Legal. Stronger Relationships. Better Outcomes.</span>
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="features-grid-container">
          {featureData.map((feature, index) => {
            const IconComponent = icons[index % icons.length];
            
            return (
              <motion.div
                key={feature.title}
                className="feature-interactive-card"
                onClick={() => setSelectedFeature({ ...feature, index })}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                style={{ '--accent-theme': feature.accentColor }}
              >
                <div className="card-glass-glow" />
                <div className="card-top-content">
                  <div className="icon-badge-wrapper">
                    <IconComponent size={22} className="card-icon" />
                  </div>
                  <span className="card-interactive-action">
                    <Maximize2 size={14} />
                  </span>
                </div>
                
                <div className="card-body-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.shortText}</p>
                </div>
                
                <div className="card-footer-action">
                  <span>Learn more</span>
                  <ArrowRight size={14} className="arrow-tr" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Center Popup Modal */}
        <AnimatePresence>
          {selectedFeature && (
            <div className="modal-overlay-backdrop" onClick={() => setSelectedFeature(null)}>
              <motion.div 
                className="centered-feature-popup"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button type="button" className="close-popup-btn" onClick={() => setSelectedFeature(null)}>
                  <X size={20} />
                </button>

                {/* Popup Layout Grid */}
                <div className="popup-grid">
                  {/* Left Column: Image & Stats */}
                  <div className="popup-visual-side">
                    <div className="popup-image-wrapper">
                      <img src={selectedFeature.image} alt={selectedFeature.title} />
                      <div className="image-overlay-shade" />
                      <span className="popup-index-badge">
                        Capability {String(selectedFeature.index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    <div className="popup-stats-row">
                      {selectedFeature.stats.map((stat) => (
                        <div className="popup-stat-block" key={stat.label}>
                          <span className="stat-label">{stat.label}</span>
                          <strong className="stat-value">{stat.value}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Information & Text */}
                  <div className="popup-info-side">
                    <div className="popup-header">
                      <div className="popup-icon-pill" style={{ backgroundColor: `${selectedFeature.accentColor}15`, color: selectedFeature.accentColor }}>
                        {(() => {
                          const Icon = icons[selectedFeature.index];
                          return <Icon size={20} />;
                        })()}
                        <span>Feature Highlight</span>
                      </div>
                      <h2>{selectedFeature.title}</h2>
                      <p className="popup-summary-text">{selectedFeature.summary}</p>
                    </div>

                    <div className="popup-divider" />

                    <div className="popup-body">
                      <p className="popup-detailed-desc">{selectedFeature.description}</p>
                      
                      <h4 className="bullets-heading">What you can do:</h4>
                      <ul className="popup-bullet-list">
                        {selectedFeature.bullets.map((bullet) => (
                          <li key={bullet}>
                            <CheckCircle2 size={16} className="bullet-check-icon" style={{ color: selectedFeature.accentColor }} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer Actions */}
                    <div className="popup-actions-footer">
                      <button type="button" className="popup-secondary-btn" onClick={() => setSelectedFeature(null)}>
                        Back to Features
                      </button>
                     
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}