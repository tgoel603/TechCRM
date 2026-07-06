import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  ShieldCheck,
  Users,
  FileText,
  BarChart3,
  CheckCircle2,
  ZoomIn,
  X,
  ChevronDown,
  Star,
  Zap,
  Lock,
} from 'lucide-react';
import './SolutionPage.css';

/* ---------------- PAGE CONTENT ---------------- */

const features = [
  {
    icon: Zap,
    title: 'Launch-Ready in Days',
    desc: 'Skip months of setup. Pre-built workflows for matters, billing, and clients are ready on day one.',
  },
  {
    icon: FileText,
    title: 'API-First Architecture',
    desc: 'Build on top of our platform or integrate it into your own product with a documented API.',
  },
  {
    icon: BarChart3,
    title: 'Usage-Based Pricing',
    desc: 'Pay for what you use as you grow — no enterprise contracts or upfront commitments required.',
  },
  {
    icon: Users,
    title: 'Team Onboarding Built In',
    desc: 'Invite new hires and contractors with role-based access, ready to work in minutes.',
  },
  {
    icon: ShieldCheck,
    title: 'Security From Day One',
    desc: 'Encryption, access controls, and audit logs included by default — no add-ons required.',
  },
  {
    icon: Rocket,
    title: 'Scales With You',
    desc: 'The same platform that runs your first 10 clients supports your first 10,000.',
  },
];

const showcases = [
  {
    tag: 'Fast Setup',
    title: 'From signup to serving clients in under a day',
    desc: 'Legal-tech startups don\u2019t have months to configure software. Get a working matter management and billing setup out of the box.',
    points: [
      'Pre-built workflow templates',
      'Guided onboarding checklist',
      'Sample data to explore instantly',
      'Import existing client lists in minutes',
    ],
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Developer-Friendly',
    title: 'Build on top of a real API, not a black box',
    desc: 'Extend the platform, sync data with your own product, or automate workflows using a documented, versioned API.',
    points: [
      'REST API with full documentation',
      'Webhooks for real-time events',
      'Sandbox environment for testing',
      'Rate limits that scale with your plan',
    ],
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
  },
  {
    tag: 'Grows With You',
    title: 'Pricing and infrastructure that scale together',
    desc: 'Start small with usage-based pricing, then move to team plans as you hire — without migrating to a different system.',
    points: [
      'Usage-based entry pricing',
      'Seamless upgrade to team plans',
      'No data migration between tiers',
      'Dedicated support as you grow',
    ],
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1000&q=80',
  },
];

const faqs = [
  {
    q: 'Do we need a large upfront commitment to get started?',
    a: 'No. Usage-based pricing means you only pay for what you use, with no enterprise contracts required to begin.',
  },
  {
    q: 'Can we integrate this into our own product using an API?',
    a: 'Yes, our REST API and webhooks are documented and available on every plan, with a sandbox environment for testing.',
  },
  {
    q: 'How quickly can we actually go live?',
    a: 'Most teams are live and serving their first clients within a day, using pre-built workflow templates and guided onboarding.',
  },
  {
    q: 'What happens as our team and client base grow?',
    a: 'The same account scales with you — upgrade plans as needed without migrating data or switching systems.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function LegalStartups() {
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
                <Rocket size={14} /> For Legal Startups
              </span>
              <h1 className="sol-hero-title">
                Launch-ready legal infrastructure,{' '}
                <span className="sol-accent-text">built to scale</span>
              </h1>
              <p className="sol-hero-desc">
                Skip the months of setup. Get matter management, billing, and a developer-friendly
                API ready from day one — priced for a growing team, not an enterprise.
              </p>
              <div className="sol-hero-actions">
                <a href="#sol-cta" className="sol-btn-primary">
                  Start Building
                </a>
                <a href="#sol-cta" className="sol-btn-secondary">
                  View API Docs
                </a>
              </div>
              <div className="sol-hero-trust">
                <span className="sol-hero-trust-item">
                  <ShieldCheck size={16} /> Security by default
                </span>
                <span className="sol-hero-trust-item">
                  <Star size={16} /> Loved by 250+ startups
                </span>
                <span className="sol-hero-trust-item">
                  <Lock size={16} /> No long-term lock-in
                </span>
              </div>

              <div className="sol-stats-strip">
                <div className="sol-stat-item">
                  <div className="sol-stat-value">250+</div>
                  <div className="sol-stat-label">Startups building on us</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">&lt;1 day</div>
                  <div className="sol-stat-label">Avg. time to launch</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">99.9%</div>
                  <div className="sol-stat-label">API uptime</div>
                </div>
                <div className="sol-stat-item">
                  <div className="sol-stat-value">Pay-as-you-go</div>
                  <div className="sol-stat-label">Pricing model</div>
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
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                  alt="Legal-tech startup team working together"
                />
              </div>
              <div className="sol-floating-card sol-float-1">
                <div className="sol-floating-icon">
                  <Zap size={18} />
                </div>
                <div>
                  <strong>Live in 6 hrs</strong>
                  <span>From signup to first client</span>
                </div>
              </div>
              <div className="sol-floating-card sol-float-2">
                <div className="sol-floating-icon">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <strong>API Healthy</strong>
                  <span>99.9% uptime this month</span>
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
            <span className="sol-eyebrow">Built for speed</span>
            <h2 className="sol-section-title">Everything a legal startup needs to move fast</h2>
            <p className="sol-section-desc">
              No enterprise sales cycle, no months of implementation — just infrastructure that works.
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
              We had our first paying client onboarded before our competitor finished their
              vendor security review. The API made all the difference.
            </p>
            <div className="sol-testimonial-person">
              <div className="sol-testimonial-avatar">AJ</div>
              <div>
                <strong>Aditya Joshi</strong>
                <span>Co-Founder, Docket (Legal-Tech Startup)</span>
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
          <h2>Ready to build on solid legal infrastructure?</h2>
          <p>Join legal-tech startups launching faster with matter management, billing, and an API that's ready from day one.</p>
          <div className="sol-cta-actions">
            <a href="/pricing" className="sol-btn-primary">
              Start Building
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