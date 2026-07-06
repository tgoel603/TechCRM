import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Scale,
  ShieldCheck,
  Clock,
  FileText,
  Calendar,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Users,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT (SEO-friendly copy) ---------------- */

const features = [
  {
    icon: Calendar,
    title: 'Smart Case Calendaring',
    desc: 'Never miss a hearing date. Automated reminders sync with court schedules and your personal calendar.',
  },
  {
    icon: FileText,
    title: 'Document Drafting Assist',
    desc: 'Generate pleadings, notices, and briefs from clause-tested templates in minutes, not hours.',
  },
  {
    icon: BarChart3,
    title: 'Client Billing Made Simple',
    desc: 'Track billable hours automatically and send professional invoices without spreadsheet chaos.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Client Records',
    desc: 'Bank-grade encryption keeps every client file, note, and communication fully confidential.',
  },
  {
    icon: Clock,
    title: 'Time-Saving Automation',
    desc: 'Routine admin — conflict checks, follow-ups, reminders — runs quietly in the background.',
  },
  {
    icon: Users,
    title: 'Client Portal',
    desc: 'Give clients a clean, branded space to view case status and share documents securely.',
  },
];

const showcases = [
  {
    tag: 'Case Management',
    title: 'Every matter, organized in one place',
    desc: 'Replace scattered folders and sticky notes with a single dashboard that tracks every active matter — deadlines, documents, and next steps included.',
    points: [
      'Unified timeline for each case',
      'Auto-tagging by matter type and court',
      'One-click status updates for clients',
      'Searchable archive of past matters',
    ],
    img: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Billing & Invoicing',
    title: 'Get paid faster, with less back-and-forth',
    desc: 'Log time as you work, generate polished invoices automatically, and let clients pay online — no more chasing payments manually.',
    points: [
      'Automatic time tracking',
      'Branded, itemized invoices',
      'Online payment links',
      'Overdue payment reminders',
    ],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Client Communication',
    title: 'Keep clients informed, effortlessly',
    desc: 'Share updates, request documents, and answer questions through a single secure thread — no more digging through email chains.',
    points: [
      'Secure messaging per matter',
      'Document requests with reminders',
      'Read receipts for key updates',
      'Mobile access for on-the-go replies',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Is this built for solo practitioners, or do I need a whole firm?',
    a: 'It\u2019s designed specifically for independent advocates managing their own practice — no minimum team size, no complex onboarding.',
  },
  {
    q: 'Can I import my existing case files and client records?',
    a: 'Yes. Our onboarding team helps migrate your existing records, contacts, and documents so you can start with everything in place.',
  },
  {
    q: 'How is client data kept confidential?',
    a: 'All data is encrypted in transit and at rest, with role-based access so only you control who sees what.',
  },
  {
    q: 'Do I need to sign a long-term contract?',
    a: 'No. Plans are month-to-month, and you can cancel anytime without penalty.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function IndividualAdvocates() {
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
                <Scale size={14} /> For Individual Advocates
              </span>
              <h1 className="sol-hero-title">
                Practice management built for the{' '}
                <span className="sol-accent-text">solo advocate</span>
              </h1>
              <p className="sol-hero-desc">
                Run your entire practice — cases, clients, billing, and deadlines — from one
                simple, secure workspace. Spend less time on admin and more time in court.
              </p>
              <div className="sol-hero-actions">
                <a href="#sol-cta" className="sol-btn-primary">
                  Get Started Free
                </a>
                <a href="#sol-cta" className="sol-btn-secondary">
                  Book a Demo
                </a>
              </div>
              <div className="sol-hero-trust">
                <span className="sol-hero-trust-item">
                  <ShieldCheck size={16} /> Bank-grade security
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> 4.8/5 advocate rating
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> No long-term contracts
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">3,200+</div>
                  <div className="sol-stat-label">Advocates onboarded</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">6 hrs</div>
                  <div className="sol-stat-label">Saved weekly on admin</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">99.9%</div>
                  <div className="sol-stat-label">Uptime guarantee</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">24/7</div>
                  <div className="sol-stat-label">Support access</div>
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
                  src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=900&q=80"
                  alt="Individual advocate reviewing case files on a laptop"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <FileText size={18} />
                </div>
                <div>
                  <strong>12 Active Cases</strong>
                  <span>All on schedule</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>₹1.4L Invoiced</strong>
                  <span>This month</span>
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
            <span className="sol-eyebrow">Why advocates choose us</span>
            <h2 className="sol-section-title">Everything your practice needs, nothing it doesn't</h2>
            <p className="sol-section-desc">
              Purpose-built tools for the way independent advocates actually work.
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
              I used to spend Sunday nights catching up on invoices and case notes. Now it
              happens automatically through the week — I finally get my weekends back.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">RA</div>
              <div>
                <strong>Rina Anand</strong>
                <span>Independent Advocate, Delhi High Court</span>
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
          <h2>Ready to simplify your practice?</h2>
          <p>Join thousands of independent advocates who\u2019ve traded spreadsheets for a system built around how they actually work.</p>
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