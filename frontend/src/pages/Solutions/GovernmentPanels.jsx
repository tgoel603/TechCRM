import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Landmark,
  ShieldCheck,
  Users,
  FileText,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Gavel,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT ---------------- */

const features = [
  {
    icon: Gavel,
    title: 'Panel Empanelment Tracking',
    desc: 'Manage empaneled advocates, their specializations, and assignment history in one registry.',
  },
  {
    icon: FileText,
    title: 'Case Allocation Workflows',
    desc: 'Assign matters to panel counsel based on jurisdiction, specialization, and current caseload.',
  },
  {
    icon: BarChart3,
    title: 'Departmental Reporting',
    desc: 'Generate audit-ready reports on case status, disposal rates, and counsel performance.',
  },
  {
    icon: ShieldCheck,
    title: 'Government-Grade Security',
    desc: 'Data residency, access controls, and audit trails aligned with public-sector requirements.',
  },
  {
    icon: Users,
    title: 'Multi-Department Access',
    desc: 'Support multiple departments or ministries operating under one panel management system.',
  },
  {
    icon: Landmark,
    title: 'Compliance Documentation',
    desc: 'Maintain a complete, searchable record of every empanelment, renewal, and disciplinary note.',
  },
];

const showcases = [
  {
    tag: 'Panel Registry',
    title: 'A single, verified record of every empaneled advocate',
    desc: 'Track qualifications, specializations, and empanelment status for every counsel on your panel, with renewal reminders built in.',
    points: [
      'Centralized advocate registry',
      'Specialization and jurisdiction tagging',
      'Empanelment renewal alerts',
      'Historical assignment records',
    ],
    img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Case Allocation',
    title: 'Assign matters fairly, and track them to disposal',
    desc: 'Allocate cases based on workload and expertise, then follow each matter through to resolution with a clear audit trail.',
    points: [
      'Workload-balanced case assignment',
      'Status tracking to disposal',
      'Escalation flags for delayed matters',
      'Full assignment history per counsel',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Reporting & Compliance',
    title: 'Audit-ready reports, without the manual compilation',
    desc: 'Generate the departmental and disposal-rate reports your office needs, formatted and ready for review.',
    points: [
      'One-click departmental summaries',
      'Disposal-rate and pendency tracking',
      'Exportable compliance records',
      'Historical audit trail for every case',
    ],
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Can multiple government departments share one panel management system?',
    a: 'Yes. The platform supports multi-department access with segregated data views, so each department manages its own panel independently.',
  },
  {
    q: 'Is the platform compliant with government data residency requirements?',
    a: 'We support configurable data residency and access controls to align with public-sector compliance requirements.',
  },
  {
    q: 'How are case allocations kept fair and auditable?',
    a: 'Allocation workflows factor in workload and specialization, and every assignment is logged with a timestamped audit trail.',
  },
  {
    q: 'Can we generate reports for internal audits or RTI requests?',
    a: 'Yes, departmental and disposal-rate reports can be generated and exported in formats suited for internal review or public disclosure.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function GovernmentPanels() {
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
                <Landmark size={14} /> For Government Panels
              </span>
              <h1 className="sol-hero-title">
                Panel and case management, built for{' '}
                <span className="sol-accent-text">public accountability</span>
              </h1>
              <p className="sol-hero-desc">
                Manage empaneled counsel, allocate cases fairly, and generate audit-ready reports
                from a system built for the standards government offices require.
              </p>
              <div className="sol-hero-actions">
                <a href="#sol-cta" className="sol-btn-primary">
                  Request Access
                </a>
                <a href="#sol-cta" className="sol-btn-secondary">
                  Book a Demo
                </a>
              </div>
              <div className="sol-hero-trust">
                <span className="sol-hero-trust-item">
                  <ShieldCheck size={16} /> Government-grade security
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> Used by 30+ departments
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> Full audit trail
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">30+</div>
                  <div className="sol-stat-label">Departments onboarded</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">8,000+</div>
                  <div className="sol-stat-label">Empaneled counsel tracked</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">27%</div>
                  <div className="sol-stat-label">Faster case disposal reporting</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">100%</div>
                  <div className="sol-stat-label">Audit-trail coverage</div>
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
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80"
                  alt="Government legal department office"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <Gavel size={18} />
                </div>
                <div>
                  <strong>412 Empaneled</strong>
                  <span>Advocates tracked</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>Audit Ready</strong>
                  <span>Reports generated</span>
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
            <span className="sol-eyebrow">Built for the public sector</span>
            <h2 className="sol-section-title">Transparent, auditable, and easy to oversee</h2>
            <p className="sol-section-desc">
              Purpose-built for government legal panels managing empanelment and litigation at scale.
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
              Preparing our quarterly disposal report used to take a full week of manual
              compilation. Now it\u2019s generated in minutes, with a complete audit trail attached.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">DV</div>
              <div>
                <strong>Deepak Varma</strong>
                <span>Legal Cell Coordinator, State Department</span>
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
          <h2>Ready to modernize panel management?</h2>
          <p>See how government legal cells use one system to manage empanelment, case allocation, and reporting.</p>
          <div className="sol-cta-actions">
            <a href="/pricing" className="sol-btn-primary">
              Request Access
            </a>
           <a href="/contact-us" className="sol-btn-secondary">
              Talk to Our Team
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