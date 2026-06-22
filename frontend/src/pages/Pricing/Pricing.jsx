import React, { useState } from 'react';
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
import './Pricing.css';

/* ---------------- DATA ---------------- */

const plans = [
  {
    name: 'Starter',
    tagline: 'For solo attorneys and small practices',
    monthly: 49,
    annual: 39,
    cta: 'Start free trial',
    highlight: false,
    features: [
      'Up to 5 active users',
      'Client & case management',
      '5GB document storage',
      'Basic invoicing & payments',
      'Shared calendar & tasks',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    tagline: 'For growing firms managing real caseloads',
    monthly: 99,
    annual: 79,
    cta: 'Start free trial',
    highlight: true,
    badge: 'Most popular',
    features: [
      'Up to 25 active users',
      'Everything in Starter, plus:',
      '100GB document storage + OCR search',
      'Trust accounting & recurring invoices',
      'E-signature workflows',
      'Custom reports & dashboards',
      'Priority email & chat support',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For multi-office firms with compliance needs',
    monthly: null,
    annual: null,
    cta: 'Talk to sales',
    highlight: false,
    features: [
      'Unlimited users',
      'Everything in Professional, plus:',
      'Unlimited document storage',
      'Advanced RBAC & department groups',
      '2FA enforcement & SSO',
      'Dedicated account manager',
      '99.9% uptime SLA',
    ],
  },
];

const comparisonRows = [
  { label: 'Active users', starter: '5', pro: '25', ent: 'Unlimited' },
  { label: 'Document storage', starter: '5GB', pro: '100GB', ent: 'Unlimited' },
  { label: 'Client portal', starter: true, pro: true, ent: true },
  { label: 'Time tracking & billing', starter: true, pro: true, ent: true },
  { label: 'Trust accounting (IOLTA)', starter: false, pro: true, ent: true },
  { label: 'E-signature workflows', starter: false, pro: true, ent: true },
  { label: 'OCR full-text document search', starter: false, pro: true, ent: true },
  { label: 'Custom report builder', starter: false, pro: true, ent: true },
  { label: 'Role-based access control', starter: 'Basic', pro: 'Advanced', ent: 'Advanced + SSO' },
  { label: '2FA authentication', starter: false, pro: true, ent: true },
  { label: 'Audit log retention', starter: '30 days', pro: '1 year', ent: 'Unlimited' },
  { label: 'Support', starter: 'Email', pro: 'Email & chat', ent: 'Dedicated manager' },
  { label: 'Uptime SLA', starter: false, pro: false, ent: '99.9%' },
];

const trustPoints = [
  { icon: ShieldCheck, text: 'Bank-grade encryption on every plan' },
  { icon: Headset, text: 'Onboarding support included' },
  { icon: Building2, text: 'Built for firms of every size' },
];

const testimonial = {
  quote:
    'We moved from three disconnected tools to one platform in under a week. The Professional plan paid for itself in the first billing cycle alone.',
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
    q: 'What happens if we exceed our storage limit?',
    a: 'We\u2019ll notify you before you hit your limit. You can purchase additional storage blocks or upgrade to a higher tier at any time.',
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

  return (
    <div className="pr-canvas">
      {/* 1. HERO BANNER — premium, with floating glow accents */}
     <section className="pr-hero-banner">
  <div className="pr-overlay"></div>

  

 

  <div className="pr-container pr-hero-content">
    <span className="pr-badge">
      SMART PRICING SOLUTIONS
    </span>

    <h1 className="pr-hero-title">
      Pricing Built For
      <span> Growing Businesses</span>
    </h1>

    <p className="pr-hero-sub">
      Start small, scale fast. Choose a pricing plan that perfectly fits
      your team's needs and unlock enterprise-grade CRM capabilities.
    </p>

    <div className="pr-hero-buttons">
      <button className="pr-primary-btn">
        Start Free Trial
      </button>

      <button className="pr-secondary-btn">
        Compare Plans
      </button>
    </div>

    <div className="pr-pricing-preview">
      <div className="preview-card">
        <h3>$29</h3>
        <span>Starter</span>
      </div>

      <div className="preview-card active">
        <h3>$79</h3>
        <span>Professional</span>
      </div>

      <div className="preview-card">
        <h3>Custom</h3>
        <span>Enterprise</span>
      </div>
    </div>
  </div>
</section>

      {/* 2. PRICING CARDS */}
      <section className="pr-section pr-plans-section">
        <div className="pr-container">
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
            <span className="pr-plan-currency">$</span>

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
        Trusted by 5000+ Businesses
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
     <section className="pr-compare-section">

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
        Find the perfect CRM solution for your team.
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
                <span>$39/mo</span>
              </div>
            </th>

            <th className="pr-highlight-col">
              <div className="pr-popular-tag">
                MOST POPULAR
              </div>

              <div className="pr-plan-head">
                <h4>Professional</h4>
                <span>$79/mo</span>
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
          Our CRM specialists will help you select
          the best solution based on your business goals.
        </p>
      </div>

      <button>
        Talk To Sales →
      </button>

    </div>

  </div>

</section>

      {/* 5. FAQ */}
      <section className="pr-section pr-faq-section">
        <div className="pr-container pr-faq-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pr-section-header"
          >
          </motion.div>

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
          <button className="pr-cta-btn">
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