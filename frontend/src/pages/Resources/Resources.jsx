import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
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
  X,
  SearchX,
} from 'lucide-react';
import blogData from './blogs/blogData';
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

// Derived views over the single blogData source, so every card on this
// page and the full article at /resources/:slug always agree.
const featuredPosts = blogData.filter((p) => p.featured);
const trendingPosts = blogData.filter((p) => p.trendingTag);
const latestArticles = blogData.filter((p) => p.latest);

const knowledgeHub = [
  { id: 'kh-1', icon: BookOpen, title: 'Legal Tech Glossary', desc: 'Plain-language definitions for 200+ legal-technology terms.', count: '200+ terms' },
  { id: 'kh-2', icon: FolderCheck, title: 'Compliance Checklists', desc: 'Downloadable, jurisdiction-specific compliance frameworks.', count: '40+ guides' },
  { id: 'kh-3', icon: TrendingUp, title: 'Industry Benchmarks', desc: 'Annual data on billing rates, case durations, and tech adoption.', count: '12 reports' },
  { id: 'kh-4', icon: Users, title: 'Expert Roundtables', desc: 'Recorded sessions with practicing attorneys and CTOs.', count: '30+ sessions' },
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
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  const isFiltering = searchQuery.trim().length > 0 || activeCategory !== null;

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogData.filter((item) => {
      const matchesQuery =
        q.length === 0 ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchesCategory = !activeCategory || item.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  const handleCategoryClick = (name) => {
    setActiveCategory((prev) => (prev === name ? null : name));
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory(null);
  };

  // Every blog card calls this to go to its full article.
  const openBlog = (slug) => navigate(`/resources/${slug}`);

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
              <input
                type="text"
                placeholder="Search technical logs, specs, or legal frameworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="res-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEARCH / FILTER RESULTS — only shown while actively searching or filtering */}
      <AnimatePresence mode="wait">
        {isFiltering && (
          <motion.section
            key="results"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="res-section res-results-section"
          >
            <div className="res-container">
              <div className="res-results-header">
                <div>
                  <span className="res-eyebrow">
                    {activeCategory ? `Category: ${activeCategory}` : 'Search'}
                  </span>
                  <h2 className="res-section-title">
                    {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''}
                    {searchQuery ? ` for "${searchQuery}"` : ''}
                  </h2>
                </div>
                <button className="res-view-all-btn" onClick={clearFilters}>
                  Clear filters <X size={16} />
                </button>
              </div>

              {filteredResults.length === 0 ? (
                <div className="res-empty-state">
                  <SearchX size={32} strokeWidth={1.5} />
                  <h3>No matching articles</h3>
                  <p>Try a different term, or clear the filter to browse everything.</p>
                  <button className="res-cta-btn" onClick={clearFilters}>
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="res-latest-grid">
                  {filteredResults.map((article) => (
                    <motion.div
                      key={article.slug}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="res-latest-card"
                      onClick={() => openBlog(article.slug)}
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
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Everything below is hidden while a search/category filter is active,
          so the person isn't looking at two conflicting sets of results. */}
      {!isFiltering && (
        <>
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
                    <motion.button
                      key={cat.name}
                      type="button"
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.07 }}
                      className="res-category-card"
                      onClick={() => handleCategoryClick(cat.name)}
                    >
                      <div className="res-category-icon">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>
                      <h3>{cat.name}</h3>
                      <span className="res-category-count">{cat.count} articles</span>
                    </motion.button>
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
                      key={post.slug}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.08 }}
                      className="res-trending-card"
                      onClick={() => openBlog(post.slug)}
                    >
                      <div className="res-trending-img-wrap">
                        <img src={post.img} alt={post.title} />
                        <span className="res-trending-tag">{post.trendingTag}</span>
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

          {/* 4. BLOG BENTO GRID */}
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
                {featuredPosts.map((post, i) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    whileHover={{ y: -15 }}
                    className="res-bento-card-wrap"
                    onClick={() => openBlog(post.slug)}
                  >
                    <div className="res-bento-glow-border" />
                    <div className="res-bento-card">
                      <div className="res-bento-img-wrap">
                        <img src={post.img} alt={post.title} />
                        <div className="res-bento-img-overlay" />
                        <button
                          type="button"
                          className="res-bento-category-pill"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCategoryClick(post.category);
                          }}
                        >
                          {post.category}
                        </button>
                      </div>
                      <div className="res-bento-body">
                        <div className="res-bento-meta">
                          <Clock size={14} />
                          <span>{post.read} read</span>
                          <span className="res-bento-dot" />
                          <span>Expert Insight</span>
                        </div>
                        <h3>{post.title}</h3>
                        <p>{post.excerpt}</p>
                        <div className="res-bento-footer">
                          <span>Read Article</span>
                          <button className="res-bento-arrow-btn" aria-label="Read article">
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
                <button className="res-view-all-btn" onClick={clearFilters}>
                  View all <ChevronRight size={16} />
                </button>
              </motion.div>

              <div className="res-latest-grid">
                {latestArticles.map((article, i) => (
                  <motion.div
                    key={article.slug}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                    className="res-latest-card"
                    onClick={() => openBlog(article.slug)}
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
                      key={item.id}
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
        </>
      )}
    </div>
  );
}