import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Handshake,
  ShieldCheck,
  Users,
  FileText,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Globe2,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT ---------------- */

const features = [
  {
    icon: Globe2,
    title: 'Multi-Client Workspace',
    desc: 'Manage retainers, one-off engagements, and long-term advisory clients from a single dashboard.',
  },
  {
    icon: FileText,
    title: 'Proposal & Engagement Letters',
    desc: 'Send professional scopes of work and get e-signatures without leaving the platform.',
  },
  {
    icon: BarChart3,
    title: 'Retainer & Utilization Tracking',
    desc: 'See exactly how much of each retainer is used, and flag engagements approaching their cap.',
  },
  {
    icon: Handshake,
    title: 'Client Relationship Timeline',
    desc: 'Every call, email, and deliverable logged against the client \u2014 full context, always at hand.',
  },
  {
    icon: ShieldCheck,
    title: 'Confidential by Design',
    desc: 'Segregated client workspaces keep every engagement\u2019s data fully separate and secure.',
  },
  {
    icon: Users,
    title: 'Collaborator Access',
    desc: 'Bring in associates or subject-matter experts on specific engagements without full platform access.',
  },
];

const showcases = [
  {
    tag: 'Engagement Management',
    title: 'Every client engagement, clearly scoped',
    desc: 'Send polished proposals, track scope changes, and keep engagement letters organized so nothing falls into ambiguity later.',
    points: [
      'Templated proposals and SOWs',
      'Built-in e-signature collection',
      'Scope-change tracking',
      'Engagement status at a glance',
    ],
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Retainer Tracking',
    title: 'Know exactly where each retainer stands',
    desc: 'Automatic tracking against retainer caps means fewer awkward conversations about overages, and clearer forecasting for your practice.',
    points: [
      'Real-time retainer usage bars',
      'Automatic overage alerts',
      'Monthly utilization summaries',
      'Client-ready usage reports',
    ],
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Client Relationships',
    title: 'Context you don\u2019t have to dig for',
    desc: 'Every interaction \u2014 calls, emails, deliverables \u2014 logged on a single timeline per client, so you\u2019re never starting from scratch.',
    points: [
      'Unified client activity timeline',
      'Shared notes across collaborators',
      'Document history per engagement',
      'Quick handoff between team members',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Can I manage both retainer clients and one-off projects in the same account?',
    a: 'Yes. Each engagement type \u2014 retainer, fixed-fee, or hourly \u2014 is tracked independently, all within one workspace.',
  },
  {
    q: 'Can I bring in outside collaborators for a specific engagement only?',
    a: 'Yes, you can grant collaborator-level access scoped to a single engagement, without giving full account access.',
  },
  {
    q: 'How are client engagements kept confidential from each other?',
    a: 'Every client workspace is logically segregated, so data from one engagement is never visible in another.',
  },
  {
    q: 'Is there a limit on the number of active clients?',
    a: 'No hard limit \u2014 the platform is built to scale from a handful of retainer clients to a full consulting practice.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function LegalConsultants() {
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
                <Handshake size={14} /> For Legal Consultants
              </span>
              <h1 className="sol-hero-title">
                Run your consultancy like a{' '}
                <span className="sol-accent-text">real practice</span>
              </h1>
              <p className="sol-hero-desc">
                Manage retainers, proposals, and client relationships from one workspace built
                for independent legal consultants and advisory practices.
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
                  <ShieldCheck size={16} /> Confidential client workspaces
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> 4.7/5 consultant rating
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> No long-term contracts
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">1,800+</div>
                  <div className="sol-stat-label">Consultants onboarded</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">22%</div>
                  <div className="sol-stat-label">More retainer capacity used</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">5,000+</div>
                  <div className="sol-stat-label">Active engagements</div>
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
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80"
                  alt="Legal consultant meeting with a client"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <Globe2 size={18} />
                </div>
                <div>
                  <strong>14 Active Clients</strong>
                  <span>Across 3 retainer tiers</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>78% Utilized</strong>
                  <span>This retainer cycle</span>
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
            <span className="sol-eyebrow">Why consultants choose us</span>
            <h2 className="sol-section-title">Built for advisory work, not just billing hours</h2>
            <p className="sol-section-desc">
              Everything an independent legal consultancy needs to manage clients professionally.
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
              My retainer clients used to email me asking how much of their hours were left.
              Now they can see it themselves, and I look far more organized for it.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">TN</div>
              <div>
                <strong>Tara Nair</strong>
                <span>Independent Legal Consultant</span>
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
          <h2>Ready to run your consultancy with confidence?</h2>
          <p>Join independent legal consultants who manage every retainer, proposal, and client relationship in one place.</p>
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