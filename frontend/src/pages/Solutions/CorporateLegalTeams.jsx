import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  ShieldCheck,
  Users,
  FileText,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Workflow,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT ---------------- */

const features = [
  {
    icon: Workflow,
    title: 'Contract Lifecycle Workflows',
    desc: 'Route contracts through review, redlines, and approval with automated stage tracking.',
  },
  {
    icon: Briefcase,
    title: 'Outside Counsel Management',
    desc: 'Track spend, matters, and performance across every external law firm in one view.',
  },
  {
    icon: BarChart3,
    title: 'Legal Spend Analytics',
    desc: 'Give the CFO a clear picture of legal spend by matter type, business unit, or vendor.',
  },
  {
    icon: FileText,
    title: 'Centralized Contract Repository',
    desc: 'Search every executed agreement instantly, with expiry and renewal alerts built in.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Security & SSO',
    desc: 'Integrate with your existing identity provider and meet internal security requirements.',
  },
  {
    icon: Users,
    title: 'Cross-Department Requests',
    desc: 'Let sales, HR, and procurement submit legal requests through a structured intake form.',
  },
];

const showcases = [
  {
    tag: 'Legal Intake',
    title: 'Stop managing requests over email',
    desc: 'Give internal teams a simple intake form that routes requests to the right in-house counsel automatically, with full visibility into status.',
    points: [
      'Structured request forms by category',
      'Automatic routing and prioritization',
      'SLA tracking for response times',
      'Requester-facing status updates',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Contract Operations',
    title: 'From draft to signature, tracked end-to-end',
    desc: 'See exactly where every contract sits in the approval chain, and who is holding it up, without chasing people down.',
    points: [
      'Configurable approval workflows',
      'Redline and version comparison',
      'Renewal and expiry alerts',
      'E-signature integration',
    ],
    img: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Spend Visibility',
    title: 'Legal spend, finally easy to report on',
    desc: 'Break down outside counsel costs by matter, department, or vendor — and export board-ready reports in a few clicks.',
    points: [
      'Real-time spend dashboards',
      'Budget vs. actuals by matter',
      'Vendor performance scoring',
      'Exportable finance-ready reports',
    ],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Can non-legal teams submit requests without a login to the full platform?',
    a: 'Yes. Requesters use a lightweight intake form, while your legal team works in the full platform — no extra licenses needed for occasional requesters.',
  },
  {
    q: 'Does this integrate with our existing contract or ERP systems?',
    a: 'We support standard integrations and API access to connect with common ERP, CLM, and identity systems used by in-house teams.',
  },
  {
    q: 'How do we track outside counsel spend against budget?',
    a: 'Legal spend analytics let you set budgets per matter or vendor and see real-time actuals against them, with alerts on overages.',
  },
  {
    q: 'Is our contract data isolated from other companies using the platform?',
    a: 'Yes, every organization\u2019s data is logically isolated, with enterprise-grade access controls and encryption at rest and in transit.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function CorporateLegalTeams() {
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
                <Briefcase size={14} /> For Corporate Legal Teams
              </span>
              <h1 className="sol-hero-title">
                In-house legal operations, <span className="sol-accent-text">under control</span>
              </h1>
              <p className="sol-hero-desc">
                Manage contracts, outside counsel, and cross-department requests from one
                platform built for the pace of a modern legal department.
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
                  <ShieldCheck size={16} /> Enterprise security & SSO
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> Used by 120+ legal departments
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> Full audit trail
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">120+</div>
                  <div className="sol-stat-label">Legal departments</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">35%</div>
                  <div className="sol-stat-label">Faster contract cycles</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">₹40Cr+</div>
                  <div className="sol-stat-label">Legal spend tracked</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">24/7</div>
                  <div className="sol-stat-label">Enterprise support</div>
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
                  src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=900&q=80"
                  alt="In-house corporate legal team reviewing contracts"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <Workflow size={18} />
                </div>
                <div>
                  <strong>48 Contracts</strong>
                  <span>In active review</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>On Budget</strong>
                  <span>Legal spend this quarter</span>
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
            <span className="sol-eyebrow">Built for in-house teams</span>
            <h2 className="sol-section-title">Run legal operations like the rest of the business</h2>
            <p className="sol-section-desc">
              Give your legal department the workflow and reporting tools other functions already expect.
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
              For the first time, our CFO can see legal spend by matter without asking me for a
              manual report. That alone justified the switch.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">SP</div>
              <div>
                <strong>Sanya Prasad</strong>
                <span>General Counsel, Veltrix Industries</span>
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
          <h2>Ready to modernize legal operations?</h2>
          <p>See how in-house teams use one platform to manage contracts, spend, and requests without the spreadsheet sprawl.</p>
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