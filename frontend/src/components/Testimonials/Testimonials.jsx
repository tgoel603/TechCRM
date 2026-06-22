import { Star } from "lucide-react";
import "./Testimonials.css";

export default function Testimonials() {
  const reviews = [
    {
      text: "TechCRM transformed how we handle client intake. Case loading is up 2x and nothing falls through the cracks anymore.",
      firm: "EllisDon Capital",
      author: "Rajan Mehta",
      role: "Managing Partner",
    },
    {
      text: "I absolutely love the clean workspace. It doubled our active case thresholds and the billing module pays for itself.",
      firm: "QPWB Law Matrix",
      author: "Sarah Collins",
      role: "Operations Director",
    },
    {
      text: "The automated document system captures every discovery row without errors. Our paralegals saved 6 hours a week.",
      firm: "McFarlane Enterprise",
      author: "David Park",
      role: "Senior Associate",
    },
    {
      text: "Real-time dashboards gave us visibility we never had before. Every partner now starts the day with TechCRM open.",
      firm: "Vertex Legal Group",
      author: "Anika Sharma",
      role: "Equity Partner",
    },
    {
      text: "Client communications, billing, and case files — all in one place. Our team onboarded in under a day.",
      firm: "Caldwell & Moore",
      author: "James Okafor",
      role: "Founding Partner",
    },
  ];

  return (
    <section className="twall-section">
      <div className="twall-orb twall-orb-1" />
      <div className="twall-orb twall-orb-2" />
      <div className="twall-orb twall-orb-3" />

      <div className="twall-header">
        <span className="twall-pill">
          <span className="twall-pill-dot" />
          Validation Wall
        </span>
        <h2 className="twall-title">
          Top firms driving <span className="twall-title-accent">real results</span>
        </h2>
        <p className="twall-subtitle">
          Trusted by 70,000+ legal professionals across the country
        </p>
      </div>

      <div className="twall-marquee-wrap">
        <div className="twall-track">
          {[...reviews, ...reviews].map((rev, idx) => (
            <div key={idx} className="twall-card">
              <div className="twall-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="twall-star" fill="currentColor" />
                ))}
                <span className="twall-rating">5.0</span>
              </div>

              <p className="twall-quote">"{rev.text}"</p>

              <div className="twall-card-footer">
                <div className="twall-avatar">
                  {rev.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="twall-author-info">
                  <p className="twall-author">{rev.author}</p>
                  <p className="twall-role">{rev.role}</p>
                </div>
                <span className="twall-firm">{rev.firm}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}