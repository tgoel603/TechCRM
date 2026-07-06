import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  Minus,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Headset,
  Building2,
  ArrowUpRight,
  Gavel,
  Quote,
} from 'lucide-react';
import { useAuthModal } from '../../context/AuthModalContext';
import './Pricing.css';

/* ---------------- DATA (from ASL LegalTech CRM product spec) ---------------- */

const plans = [
  {
    name: 'Starter',
    tagline: 'For individual advocates & solo practice',
    monthly: 999,
    annual: 799,
    cta: 'Start free trial',
    action: 'trial',
    highlight: false,
    features: [
      'Up to 3 active users',
      'Case Management & Client Portal',
      'Court Diary with hearing reminders',
      '10GB Document Vault',
      'Basic billing & invoicing',
      'eSign — up to 20 docs/month',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    tagline: 'For growing firms & law firms managing real caseloads',
    monthly: 2999,
    annual: 2399,
    cta: 'Start free trial',
    action: 'trial',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Up to 15 active users',
      'Everything in Starter, plus:',
      'AI Legal Assistant (chat & drafting)',
      'AI Document Review & Case Summary',
      '100GB Document Vault + OCR search',
      'Video Consultation (Zoom / Meet / WebRTC)',
      'WhatsApp, SMS & Email notifications',
      'Team & staff management with permissions',
      'Priority chat & email support',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For law firms, corporate legal teams & government panels',
    monthly: null,
    annual: null,
    cta: 'Talk to sales',
    action: 'sales',
    highlight: false,
    features: [
      'Unlimited users & branch management',
      'Everything in Professional, plus:',
      'Legal & Document Marketplace access',
      'Contract Management & compliance calendar',
      'Advanced RBAC, audit logs & white-label',
      'Dedicated account manager',
      '99.9% uptime SLA',
    ],
  },
];

const comparisonRows = [
  { label: 'Active users', starter: '3', pro: '15', ent: 'Unlimited' },
  { label: 'Document Vault storage', starter: '10GB', pro: '100GB', ent: 'Unlimited' },
  { label: 'Case Management & Client Portal', starter: true, pro: true, ent: true },
  { label: 'Court Diary & hearing reminders', starter: true, pro: true, ent: true },
  { label: 'AI Legal Assistant', starter: false, pro: true, ent: true },
  { label: 'AI Document Review & Case Summary', starter: false, pro: true, ent: true },
  { label: 'AI Legal Research (IPC/BNS, case laws)', starter: false, pro: true, ent: true },
  { label: 'eSign integration', starter: 'Basic', pro: 'Full workflow', ent: 'Full workflow' },
  { label: 'Video Consultation', starter: false, pro: true, ent: true },
  { label: 'Staff & branch management', starter: false, pro: 'Basic', ent: 'Advanced' },
  { label: 'Legal & Document Marketplace access', starter: false, pro: false, ent: true },
  { label: 'Audit log retention', starter: '30 days', pro: '1 year', ent: 'Unlimited' },
  { label: 'Support', starter: 'Email', pro: 'Priority chat & email', ent: 'Dedicated manager' },
  { label: 'Uptime SLA', starter: false, pro: false, ent: '99.9%' },
];

const trustPoints = [
  { icon: ShieldCheck, text: 'Bank-grade encryption on every plan' },
  { icon: Headset, text: 'Onboarding support included' },
  { icon: Building2, text: 'Built for advocates, firms & corporate legal teams' },
];

const testimonial = {
  quote:
    'We moved case management, billing, and client communication into one platform in under a week. The Professional plan paid for itself in the first billing cycle alone.',
  name: 'M. Whitfield',
  title: 'Managing Partner, Whitfield & Cole',
};

const faqs = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes. You can upgrade or downgrade at any time from your billing settings. Changes are pro-rated automatically on your next invoice.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Starter and Professional both include a 14-day free trial with full feature access — no credit card required to begin.',
  },
  {
    q: 'How does per-seat billing work?',
    a: 'You\u2019re billed for the number of active user accounts on your plan each month. Client portal accounts are always free and unlimited.',
  },
  {
    q: 'Is the AI Legal Assistant a substitute for a lawyer?',
    a: 'No. The AI Legal Assistant provides informational guidance — required documents, applicable law, and next steps — but it is not a substitute for advice from a qualified advocate.',
  },
  {
    q: 'Do you offer discounts for nonprofits or legal aid organizations?',
    a: 'Yes — reach out to our sales team with your organization details and we\u2019ll work out a reduced-rate plan for qualifying nonprofits.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();
  const { openAuthModal } = useAuthModal();

  const handlePlanAction = (plan) => {
    if (plan.action === 'trial') {
      openAuthModal('signup', 'user');
    } else {
      navigate('/contact-us');
    }
  };

  const scrollToCompare = () => {
    const el = document.getElementById('compare');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const previewPlans = plans.map((p) => ({
    name: p.name,
    price: p.monthly === null ? 'Custom' : `₹${annual ? p.annual : p.monthly}`,
  }));

  return (
    <div className="pr-canvas">
      {/* 1. HERO BANNER — premium, with floating glow accents */}
      <section className="pr-hero-banner">
        <div className="pr-overlay"></div>

        <div className="pr-container pr-hero-content">
          <span className="pr-badge">
            SMART PRICING FOR LEGAL PRACTICES
          </span>

          <h1 className="pr-hero-title">
            Pricing Built For
            <span> Modern Legal Teams</span>
          </h1>

          <p className="pr-hero-sub">
            Start small, scale fast. Choose a plan that fits your practice —
            from solo advocates to enterprise law firms — and unlock
            AI-powered legal practice management.
          </p>

          <div className="pr-hero-buttons">
            <button className="pr-primary-btn" onClick={() => openAuthModal('signup', 'user')}>
              Start Free Trial
            </button>

            <button className="pr-secondary-btn" onClick={scrollToCompare}>
              Compare Plans
            </button>
          </div>

          <div className="pr-pricing-preview">
            {previewPlans.map((p, i) => (
              <div key={p.name} className={`preview-card ${i === 1 ? 'active' : ''}`}>
                <h3>{p.price}</h3>
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PRICING CARDS */}
      <section className="pr-section pr-plans-section">
        <div className="pr-container">

          {/* Billing period toggle — functional */}
          <div className="pr-billing-toggle">
            <span className={!annual ? 'pr-toggle-label pr-toggle-label-active' : 'pr-toggle-label'}>
              Monthly
            </span>
            <button
              type="button"
              className={`pr-toggle-track ${annual ? 'pr-toggle-track-on' : ''}`}
              onClick={() => setAnnual((a) => !a)}
              aria-label="Toggle monthly or annual billing"
            >
              <span className="pr-toggle-thumb" />
            </button>
            <span className={annual ? 'pr-toggle-label pr-toggle-label-active' : 'pr-toggle-label'}>
              Annual <span className="pr-toggle-save">Save 20%</span>
            </span>
          </div>

          <div className="pr-plans-grid">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -12 }}
                className={`pr-plan-card ${
                  plan.highlight ? "pr-plan-highlight" : ""
                }`}
              >
                <div className="pr-card-bg"></div>

                {plan.highlight && (
                  <>
                    <div className="pr-plan-glow"></div>

                    <div className="pr-plan-badge">
                      <Sparkles size={14} />
                      MOST POPULAR
                    </div>
                  </>
                )}

                <div className="pr-card-top">
                  <h3 className="pr-plan-name">{plan.name}</h3>
                  <p className="pr-plan-tagline">{plan.tagline}</p>
                </div>

                <div className="pr-price-wrapper">
                  {plan.monthly === null ? (
                    <span className="pr-plan-price-custom">
                      Custom
                    </span>
                  ) : (
                    <>
                      <span className="pr-plan-currency">₹</span>

                      <motion.span
                        key={annual ? `annual-${plan.name}` : `monthly-${plan.name}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="pr-plan-price"
                      >
                        {annual ? plan.annual : plan.monthly}
                      </motion.span>

                      <span className="pr-plan-period">
                        /user/month
                      </span>
                    </>
                  )}
                </div>

                {annual && plan.monthly !== null && (
                  <div className="pr-saving-badge">
                    Save 20% Annually
                  </div>
                )}
                {plan.monthly === null && (
                  <div className="pr-saving-badge">
                    Contact Sales
                  </div>
                )}

                <button
                  className={`pr-plan-btn ${
                    plan.highlight
                      ? "pr-plan-btn-primary"
                      : "pr-plan-btn-outline"
                  }`}
                  onClick={() => handlePlanAction(plan)}
                >
                  {plan.cta}
                  <ArrowUpRight size={18} />
                </button>

                <ul className="pr-plan-feature-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <div className="feature-icon">
                        <Check size={12} />
                      </div>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pr-card-footer">
                  Trusted by 5000+ legal professionals
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIAL STRIP */}
      <section className="pr-testimonial-section">
        <div className="pr-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pr-testimonial-card"
          >
            <Quote className="pr-testimonial-mark" />
            <p className="pr-testimonial-quote">"{testimonial.quote}"</p>
            <div className="pr-testimonial-author">
              <span className="pr-testimonial-name">{testimonial.name}</span>
              <span className="pr-testimonial-title">{testimonial.title}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. COMPARISON TABLE */}
      <section className="pr-compare-section" id="compare">

        <div className="pr-compare-bg-orb orb-1"></div>
        <div className="pr-compare-bg-orb orb-2"></div>

        <div className="pr-container">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pr-compare-header"
          >
            <span className="pr-compare-badge">
              PLAN COMPARISON
            </span>

            <h2>
              Compare Every Plan
              <span> Side By Side</span>
            </h2>

            <p>
              Find the perfect legal practice management solution for your team.
              Scale confidently with transparent pricing and
              enterprise-grade capabilities.
            </p>
          </motion.div>

          <div className="pr-table-wrap">

            <table className="pr-compare-table">

              <thead>
                <tr>

                  <th className="pr-table-feature">
                    Features
                  </th>

                  <th>
                    <div className="pr-plan-head">
                      <h4>Starter</h4>
                      <span>₹{annual ? plans[0].annual : plans[0].monthly}/mo</span>
                    </div>
                  </th>

                  <th className="pr-highlight-col">
                    <div className="pr-popular-tag">
                      MOST POPULAR
                    </div>

                    <div className="pr-plan-head">
                      <h4>Professional</h4>
                      <span>₹{annual ? plans[1].annual : plans[1].monthly}/mo</span>
                    </div>
                  </th>

                  <th>
                    <div className="pr-plan-head">
                      <h4>Enterprise</h4>
                      <span>Custom</span>
                    </div>
                  </th>

                </tr>
              </thead>

              <tbody>

                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="pr-table-feature">
                      {row.label}
                    </td>

                    <td>{renderCell(row.starter)}</td>

                    <td className="pr-highlight-col">
                      {renderCell(row.pro)}
                    </td>

                    <td>{renderCell(row.ent)}</td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <div className="pr-compare-cta">

            <div className="pr-compare-cta-content">
              <h3>
                Not sure which plan is right for you?
              </h3>

              <p>
                Our legal-tech specialists will help you select
                the best solution based on your practice size and workflow.
              </p>
            </div>

            <button onClick={() => navigate('/contact-us')}>
              Talk To Sales →
            </button>

          </div>

        </div>

      </section>

      {/* 5. FAQ */}
      <section className="pr-section pr-faq-section">
        <div className="pr-container pr-faq-container">
          <div className="pr-faq-list">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`pr-faq-item ${openFaq === i ? 'pr-faq-open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <div className="pr-faq-question">
                  <h4>{faq.q}</h4>
                  <ChevronDown size={20} className="pr-faq-chevron" />
                </div>
                <div className="pr-faq-answer-wrap">
                  <p className="pr-faq-answer">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="pr-cta-section">
        <div className="pr-cta-card">
          <div className="pr-cta-glow" />
          <Gavel className="pr-cta-icon" />
          <h2>Still deciding which plan fits?</h2>
          <p>Talk to our team and we'll recommend the right plan for your firm's size and workflow.</p>
          <button className="pr-cta-btn" onClick={() => navigate('/contact-us')}>
            Talk to sales <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}

function renderCell(value) {
  if (value === true) return <Check size={18} className="pr-table-check" />;
  if (value === false) return <Minus size={16} className="pr-table-minus" />;
  return <span className="pr-table-text">{value}</span>;
}