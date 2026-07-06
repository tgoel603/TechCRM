import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUp,
  Clock,
  Calendar,
  Link2,
  Check,
  Share2,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import blogData, { getBlogBySlug } from './blogData';
import './BlogPost.css';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = getBlogBySlug(slug);

  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [copied, setCopied] = useState(false);

  // Reading progress bar + back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
      setShowTop(scrollTop > 700);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  // Jump to top whenever a new article loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="blog-canvas blog-not-found">
        <span className="blog-doc-id">FILE NOT FOUND</span>
        <h1>We couldn't find that article</h1>
        <p>It may have been moved, renamed, or the link is out of date.</p>
        <button className="blog-back-btn" onClick={() => navigate('/resources')}>
          <ArrowLeft size={16} /> Back to Resources
        </button>
      </div>
    );
  }

  const postIndex = blogData.findIndex((p) => p.slug === post.slug);
  const docId = `FILE NO. ${String(postIndex + 1).padStart(3, '0')} / ${post.category
    .split(' ')[0]
    .toUpperCase()}`;

  const related = blogData
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — fail silently, button stays as "Copy link"
    }
  };

  return (
    <article className="blog-canvas">
      {/* Reading progress bar */}
      <div className="blog-progress-track">
        <div className="blog-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* HERO */}
      <div className="blog-hero">
        <img src={post.img} alt={post.title} className="blog-hero-img" />
        <div className="blog-hero-overlay" />
        <div className="blog-hero-content">
          <Link to="/resources" className="blog-back-link">
            <ArrowLeft size={16} /> Back to Resources
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="blog-tag-row">
              <span className="blog-doc-id">{docId}</span>
              <span className="blog-category-pill">{post.category}</span>
            </div>
            <h1>{post.title}</h1>
            <div className="blog-meta">
              <span className="blog-meta-item">
                <Calendar size={14} /> {post.date}
              </span>
              <span className="blog-meta-dot" />
              <span className="blog-meta-item">
                <Clock size={14} /> {post.read} read
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* BODY + SIDEBAR */}
      <div className="blog-layout">
        <div className="blog-body-container">
          <p className="blog-excerpt">{post.excerpt}</p>

          <div className="blog-content">
            {post.content.map((paragraph, i) =>
              i === 1 && post.content.length > 2 ? (
                <blockquote key={i} className="blog-pullquote">
                  {paragraph}
                </blockquote>
              ) : (
                <p key={i} className={i === 0 ? 'blog-lead-para' : ''}>
                  {paragraph}
                </p>
              )
            )}
          </div>

          <div className="blog-divider" />

          <div className="blog-footer-row">
            <span className="blog-tag">#{post.category.replace(/\s+/g, '')}</span>
            <button className="blog-resources-link" onClick={() => navigate('/resources')}>
              All resources <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <aside className="blog-sidebar">
          <div className="blog-sidebar-card">
            <h4>Share this article</h4>
            <div className="blog-share-list">
              <button className="blog-share-btn" onClick={handleCopyLink}>
                {copied ? <Check size={16} /> : <Link2 size={16} />}
                {copied ? 'Copied' : 'Copy link'}
              </button>
              <a
                className="blog-share-btn"
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  shareUrl
                )}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Share2 size={16} /> Twitter
              </a>
              <a
                className="blog-share-btn"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="blog-sidebar-card blog-sidebar-desk">
            <span className="blog-doc-id blog-doc-id-small">EDITORIAL DESK</span>
            <p>
              Reviewed by our editorial and legal-tech desk for accuracy before publication.
            </p>
          </div>
        </aside>
      </div>

      {/* RELATED ARTICLES */}
      {related.length > 0 && (
        <section className="blog-related-section">
          <div className="blog-related-container">
            <span className="blog-eyebrow">Keep reading</span>
            <h2>More in {post.category}</h2>
            <div className="blog-related-grid">
              {related.map((item, i) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="blog-related-card"
                  onClick={() => navigate(`/resources/${item.slug}`)}
                >
                  <div className="blog-related-img-wrap">
                    <img src={item.img} alt={item.title} />
                  </div>
                  <div className="blog-related-body">
                    <span className="blog-related-category">{item.category}</span>
                    <h4>{item.title}</h4>
                    <span className="blog-related-read">
                      <Clock size={12} /> {item.read} read
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* BACK TO TOP */}
      <button
        className={`blog-top-btn ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </article>
  );
}