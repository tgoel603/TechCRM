import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  ShieldCheck,
  Users,
  FileText,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Network,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT ---------------- */

const features = [
  {
    icon: Network,
    title: 'Firm-Wide Case Visibility',
    desc: 'Partners and associates see the same real-time view of every matter, across every practice group.',
  },
  {
    icon: Users,
    title: 'Team & Role Management',
    desc: 'Assign matters, delegate tasks, and control access with granular, role-based permissions.',
  },
  {
    icon: BarChart3,
    title: 'Firm-Level Reporting',
    desc: 'Track utilization, realization, and revenue by practice group, partner, or client — in one dashboard.',
  },
  {
    icon: FileText,
    title: 'Centralized Document Vault',
    desc: 'Every contract, brief, and precedent lives in one searchable, version-controlled repository.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-Grade Security',
    desc: 'SOC2-aligned infrastructure, audit logs, and encryption that satisfies your largest clients\u2019 diligence.',
  },
  {
    icon: Building2,
    title: 'Multi-Office Support',
    desc: 'Manage multiple branches or practice locations under one unified firm account.',
  },
];

const showcases = [
  {
    tag: 'Matter Management',
    title: 'One system of record for the entire firm',
    desc: 'Give every partner, associate, and paralegal a single source of truth for active matters — no more duplicate spreadsheets across departments.',
    points: [
      'Practice-group level dashboards',
      'Conflict checks across the whole firm',
      'Task delegation with deadline tracking',
      'Client-matter hierarchy built in',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Financial Operations',
    title: 'Billing and realization, without the guesswork',
    desc: 'See utilization and realization rates by partner or practice group, and turn WIP into invoices clients actually pay on time.',
    points: [
      'Firm-wide billing dashboard',
      'Trust accounting compliance',
      'Automated WIP-to-invoice workflows',
      'Client-level profitability reports',
    ],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Knowledge Management',
    title: 'Institutional knowledge that outlasts turnover',
    desc: 'Precedents, templates, and past work product stay searchable and reusable — even as associates come and go.',
    points: [
      'Firm-wide precedent library',
      'Version history on every document',
      'Permission-based access by team',
      'Full-text search across matters',
    ],
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Can this scale from a 10-person firm to a 200-person firm?',
    a: 'Yes. Pricing and infrastructure scale with your headcount, and multi-office support is built in from day one.',
  },
  {
    q: 'How does permission management work across practice groups?',
    a: 'Admins set role-based permissions at the firm, practice-group, or individual-matter level, so sensitive files stay restricted to the right people.',
  },
  {
    q: 'Do you support migration from our existing practice management software?',
    a: 'Our implementation team handles data migration, including matters, contacts, documents, and billing history.',
  },
  {
    q: 'Is the platform compliant with client data security requirements?',
    a: 'Yes — our infrastructure is built to satisfy the security diligence typically required by enterprise and institutional clients.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function LawFirms() {
  const [openFaq, setOpenFaq] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  return (
    <div className="sol-page">
      {/* HERO */}
      <section className="sol-hero">
        <div className="sol-hero-glow" />
        <div className="sol-container">
          <div className="sol-hero-grid">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sol-hero-badge">
                <Building2 size={14} /> For Law Firms
              </span>
              <h1 className="sol-hero-title">
                One platform to run your <span className="sol-accent-text">entire firm</span>
              </h1>
              <p className="sol-hero-desc">
                From matter intake to billing to knowledge management — give every partner,
                associate, and paralegal the same real-time view of the firm.
              </p>
              <div className="sol-hero-actions">
                <a href="#sol-cta" className="sol-btn-primary">
                  Get Started
                </a>
                <a href="#sol-cta" className="sol-btn-secondary">
                  Book a Demo
                </a>
              </div>
              <div className="sol-hero-trust">
                <span className="sol-hero-trust-item">
                  <ShieldCheck size={16} /> Enterprise-grade security
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> Trusted by 400+ firms
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> Role-based access control
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">400+</div>
                  <div className="sol-stat-label">Firms onboarded</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">18%</div>
                  <div className="sol-stat-label">Avg. realization lift</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">50k+</div>
                  <div className="sol-stat-label">Matters managed</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">24/7</div>
                  <div className="sol-stat-label">Priority support</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="sol-hero-visual"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="sol-hero-img-frame">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
                  alt="Law firm team collaborating in a conference room"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <Network size={18} />
                </div>
                <div>
                  <strong>6 Practice Groups</strong>
                  <span>Synced in real time</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>92% Realization</strong>
                  <span>This quarter</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sol-section">
        <div className="sol-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sol-section-header"
          >
            <span className="sol-eyebrow">Built for firm-wide scale</span>
            <h2 className="sol-section-title">Everything a growing firm needs to stay aligned</h2>
            <p className="sol-section-desc">
              Purpose-built for firms managing multiple practice groups, partners, and offices.
            </p>
          </motion.div>

          <div className="sol-features-grid">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="sol-feature-card"
                >
                  <div className="sol-feature-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="sol-section" style={{ background: '#f6f2fc' }}>
        <div className="sol-container">
          {showcases.map((s, i) => (
            <div key={s.title} className={`sol-showcase-row ${i % 2 === 1 ? 'sol-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 1 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="sol-showcase-media"
                onClick={() => setLightbox(s)}
              >
                <img src={s.img} alt={s.title} />
                <div className="sol-showcase-zoom-hint">
                  <span>
                    <ZoomIn size={14} /> View larger
                  </span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 1 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="sol-showcase-content"
              >
                <span className="sol-showcase-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul className="sol-checklist">
                  {s.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={18} /> {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="sol-section">
        <div className="sol-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sol-testimonial-card"
          >
            <div className="sol-testimonial-quote-mark">"</div>
            <p className="sol-testimonial-text">
              We went from five disconnected spreadsheets across practice groups to a single
              dashboard our managing partner actually checks every morning.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">MK</div>
              <div>
                <strong>Manav Kapoor</strong>
                <span>Managing Partner, Kapoor & Associates</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sol-section" style={{ background: '#f6f2fc' }}>
        <div className="sol-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sol-section-header"
          >
            <span className="sol-eyebrow">Common questions</span>
            <h2 className="sol-section-title">Frequently Asked Questions</h2>
          </motion.div>
          <div className="sol-faq-list">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className={`sol-faq-item ${openFaq === i ? 'sol-faq-open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <div className="sol-faq-question">
                  <h4>{faq.q}</h4>
                  <ChevronDown size={20} className="sol-faq-chevron" />
                </div>
                <div className="sol-faq-answer-wrap">
                  <p className="sol-faq-answer">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sol-cta-section" id="sol-cta">
        <div className="sol-cta-card">
          <h2>Ready to align your whole firm?</h2>
          <p>See how firms of every size use one platform to run matters, billing, and knowledge management together.</p>
          <div className="sol-cta-actions">
            <a href="/pricing" className="sol-btn-primary">
              Start Free Trial
            </a>
            <a href="/contact-us" className="sol-btn-secondary">
              Talk to Sales
            </a>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="sol-lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="sol-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button className="sol-lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
              <X size={18} />
            </button>
            <img src={lightbox.img} alt={lightbox.title} />
            <div className="sol-lightbox-caption">{lightbox.title}</div>
          </div>
        </div>
      )}
    </div>
  );
}