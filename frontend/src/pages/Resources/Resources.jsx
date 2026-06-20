import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Search,
  Clock,
  ChevronRight,
  ChevronDown,
  Shield,
  Scale,
  FileText,
  Cpu,
  Lock,
  Gavel,
  TrendingUp,
  Users,
  FolderCheck,
  BookOpen,
  Mail,
} from 'lucide-react';
import './Resources.css';

/* ---------------- DATA ---------------- */

const categories = [
  { icon: Cpu, name: 'AI & Legal', count: 24 },
  { icon: Shield, name: 'Compliance', count: 18 },
  { icon: Lock, name: 'Security', count: 15 },
  { icon: Gavel, name: 'Litigation', count: 21 },
  { icon: FileText, name: 'Contracts', count: 12 },
  { icon: Scale, name: 'Regulatory', count: 9 },
];

const blogPosts = [
  {
    title: 'Forensic AI: The Future of Litigation',
    category: 'AI & Legal',
    read: '8 min',
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'GDPR 2026: The New Standard',
    category: 'Compliance',
    read: '12 min',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Cyber-Forensics Evidence',
    category: 'Security',
    read: '10 min',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
  },
];

const trendingPosts = [
  {
    title: 'How Predictive Analytics Is Reshaping Case Strategy',
    tag: 'Trending #1',
    read: '9 min',
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'E-Discovery at Scale: Lessons From 10M+ Documents',
    tag: 'Trending #2',
    read: '11 min',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Smart Contracts vs. Traditional Agreements',
    tag: 'Trending #3',
    read: '7 min',
    img: 'https://images.unsplash.com/photo-1640622300229-4176383931ee?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Building a Zero-Trust Architecture for Law Firms',
    tag: 'Trending #4',
    read: '13 min',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'The Rise of Legal Ops as a Tech Discipline',
    tag: 'Trending #5',
    read: '6 min',
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
  },
];

const latestArticles = [
  { title: 'Automating Conflict Checks With Fuzzy Matching', category: 'AI & Legal', date: 'Jun 18, 2026', read: '6 min', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80' },
  { title: 'Inside an IOLTA-Compliant Trust Ledger', category: 'Compliance', date: 'Jun 14, 2026', read: '9 min', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80' },
  { title: 'Zero-Knowledge Proofs in Evidence Chains', category: 'Security', date: 'Jun 10, 2026', read: '14 min', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=800&q=80' },
  { title: 'Drafting Enforceable Smart Contract Clauses', category: 'Contracts', date: 'Jun 6, 2026', read: '8 min', img: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=800&q=80' },
  { title: 'Cross-Border Data Transfer After Schrems III', category: 'Regulatory', date: 'May 30, 2026', read: '10 min', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80' },
  { title: 'A Litigator\u2019s Guide to Chain-of-Custody Logging', category: 'Litigation', date: 'May 24, 2026', read: '7 min', img: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=800&q=80' },
];

const knowledgeHub = [
  { icon: BookOpen, title: 'Legal Tech Glossary', desc: 'Plain-language definitions for 200+ legal-technology terms.', count: '200+ terms' },
  { icon: FolderCheck, title: 'Compliance Checklists', desc: 'Downloadable, jurisdiction-specific compliance frameworks.', count: '40+ guides' },
  { icon: TrendingUp, title: 'Industry Benchmarks', desc: 'Annual data on billing rates, case durations, and tech adoption.', count: '12 reports' },
  { icon: Users, title: 'Expert Roundtables', desc: 'Recorded sessions with practicing attorneys and CTOs.', count: '30+ sessions' },
];

const stats = [
  { value: 150, suffix: '+', label: 'Technical Articles' },
  { value: 40, suffix: 'K+', label: 'Monthly Readers' },
  { value: 98, suffix: '%', label: 'Reader Satisfaction' },
  { value: 25, suffix: '+', label: 'Legal Jurisdictions Covered' },
];

const faqs = [
  {
    q: 'How often is new legal-tech content published?',
    a: 'We publish new technical breakdowns, compliance updates, and case studies every week, with major reports released quarterly.',
  },
  {
    q: 'Are these articles written by practicing attorneys?',
    a: 'Yes. Every piece is reviewed by licensed attorneys and technical specialists before publication to ensure accuracy on both legal and engineering fronts.',
  },
  {
    q: 'Can I request a deep-dive on a specific compliance topic?',
    a: 'Absolutely. Use the newsletter form below or your account dashboard to submit topic requests for upcoming editorial cycles.',
  },
  {
    q: 'Do you cover international or only domestic regulations?',
    a: 'Our coverage spans 25+ jurisdictions, including GDPR, CCPA, and emerging AI-governance frameworks across the EU, US, and APAC.',
  },
];

/* ---------------- COMPONENT ---------------- */

export default function Resources() {
  const [openFaq, setOpenFaq] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div className="res-canvas">
      {/* 1. HERO BANNER — unchanged */}
      <section className="res-hero-banner">
        <div className="res-hero-bg-overlay" />
        <div className="premium-about-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center-alignment"
          >
            <div className="roadmap-micro-tag-badge center-tag mb-4">
              <span>KNOWLEDGE BASE</span>
            </div>
            <h1 className="hero-main-title text-center">Insights &amp; Legal Logs</h1>
            <p className="section-sub-heading-center">
              Architecting the future of legal technology through rigorous documentation.
            </p>
            <div className="res-search-container mt-8">
              <Search className="search-icon" />
              <input type="text" placeholder="Search technical logs, specs, or legal frameworks..." />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="res-section res-categories-section">
        <div className="res-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header"
          >
            <span className="res-eyebrow">Browse by topic</span>
            <h2 className="res-section-title">Explore Categories</h2>
            <p className="res-section-desc">
              Find the legal-tech intelligence relevant to your practice area.
            </p>
          </motion.div>

          <div className="res-categories-grid">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="res-category-card"
                >
                  <div className="res-category-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3>{cat.name}</h3>
                  <span className="res-category-count">{cat.count} articles</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TRENDING BLOGS CAROUSEL */}
      <section className="res-section res-trending-section">
        <div className="res-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header"
          >
            <span className="res-eyebrow">Hot right now</span>
            <h2 className="res-section-title">Trending Blogs</h2>
            <p className="res-section-desc">The most-read technical breakdowns this month.</p>
          </motion.div>

          <div className="res-carousel-track-wrap">
            <div className="res-carousel-track">
              {trendingPosts.map((post, i) => (
                <motion.div
                  key={post.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="res-trending-card"
                >
                  <div className="res-trending-img-wrap">
                    <img src={post.img} alt={post.title} />
                    <span className="res-trending-tag">{post.tag}</span>
                  </div>
                  <div className="res-trending-content">
                    <h4>{post.title}</h4>
                    <div className="res-trending-meta">
                      <Clock size={13} />
                      <span>{post.read} read</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLOG BENTO GRID — original, unchanged content, plain CSS */}
      <section className="res-section res-bento-section">
        <div className="res-bento-glow-1" />
        <div className="res-bento-glow-2" />
        <div className="res-container res-bento-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header"
          >
            <span className="res-eyebrow">Editor's picks</span>
            <h2 className="res-section-title">Featured Insights</h2>
          </motion.div>

          <div className="res-bento-grid">
            {blogPosts.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -15 }}
                className="res-bento-card-wrap"
              >
                <div className="res-bento-glow-border" />
                <div className="res-bento-card">
                  <div className="res-bento-img-wrap">
                    <img src={post.img} alt={post.title} />
                    <div className="res-bento-img-overlay" />
                    <span className="res-bento-category-pill">{post.category}</span>
                  </div>
                  <div className="res-bento-body">
                    <div className="res-bento-meta">
                      <Clock size={14} />
                      <span>{post.read} read</span>
                      <span className="res-bento-dot" />
                      <span>Expert Insight</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>
                      A deep dive into {post.title.toLowerCase()} methodologies, covering
                      enterprise-grade implementation and forensic legal frameworks.
                    </p>
                    <div className="res-bento-footer">
                      <span>Read Article</span>
                      <button className="res-bento-arrow-btn">
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LATEST ARTICLES GRID */}
      <section className="res-section res-latest-section">
        <div className="res-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header res-section-header-row"
          >
            <div>
              <span className="res-eyebrow">Fresh off the press</span>
              <h2 className="res-section-title">Latest Articles</h2>
            </div>
            <button className="res-view-all-btn">
              View all <ChevronRight size={16} />
            </button>
          </motion.div>

          <div className="res-latest-grid">
            {latestArticles.map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="res-latest-card"
              >
                <div className="res-latest-img-wrap">
                  <img src={article.img} alt={article.title} />
                </div>
                <div className="res-latest-body">
                  <span className="res-latest-category">{article.category}</span>
                  <h4>{article.title}</h4>
                  <div className="res-latest-meta">
                    <span>{article.date}</span>
                    <span className="res-bento-dot" />
                    <span>{article.read} read</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KNOWLEDGE HUB */}
      <section className="res-section res-knowledge-section">
        <div className="res-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header"
          >
            <span className="res-eyebrow">Reference library</span>
            <h2 className="res-section-title">Knowledge Hub</h2>
            <p className="res-section-desc">
              Structured resources for deeper, self-paced learning.
            </p>
          </motion.div>

          <div className="res-knowledge-grid">
            {knowledgeHub.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="res-knowledge-card"
                >
                  <div className="res-knowledge-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="res-knowledge-footer">
                    <span>{item.count}</span>
                    <ArrowUpRight size={16} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

     

      {/* 8. FAQ SECTION */}
      <section className="res-section res-faq-section">
        <div className="res-container res-faq-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="res-section-header"
          >
            <span className="res-eyebrow">Need clarity?</span>
            <h2 className="res-section-title">Frequently Asked Questions</h2>
          </motion.div>

          <div className="res-faq-list">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`res-faq-item ${openFaq === i ? 'res-faq-open' : ''}`}
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <div className="res-faq-question">
                  <h4>{faq.q}</h4>
                  <ChevronDown size={20} className="res-faq-chevron" />
                </div>
                <div className="res-faq-answer-wrap">
                  <p className="res-faq-answer">{faq.a}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER / PREMIUM CTA */}
      <section className="res-cta-section">
        <div className="res-cta-card">
          <div className="res-cta-icon">
            <Mail size={28} strokeWidth={1.6} />
          </div>
          <h2>Stay Ahead of Global Legal Shifts</h2>
          <p>
            Get exclusive forensic AI insights and infrastructure updates delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="res-cta-success">
              You're subscribed. Watch your inbox for the next dispatch.
            </div>
          ) : (
            <form className="res-cta-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@lawfirm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="res-cta-btn">
                Subscribe to Insights <ChevronRight size={18} />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}