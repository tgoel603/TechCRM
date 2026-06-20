import { Star } from "lucide-react";
import "./Testimonials.css";

export default function Testimonials() {
  const reviews = [
    {
      text: "The organization tools and easy integrations inside Litify transformed our legal compliance throughput completely.",
      firm: "EllisDon Capital",
    },
    {
      text: "I absolutely love the clean sandbox workspace modules. It has doubled our active case loading thresholds.",
      firm: "QPWB Law Matrix",
    },
    {
      text: "The automated conditional layout system captures complex discovery rows without data corruption errors.",
      firm: "McFarlane Enterprise",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <span className="pill-tag-blue">Validation Wall</span>

        <h2 className="testimonials-title">
          Top companies driving real results
        </h2>
      </div>

      <div className="marquee-wrapper mask-fade-edges">
        <div className="marquee-sliding-track">
          {[...reviews, ...reviews].map((rev, idx) => (
            <div key={idx} className="marquee-review-card">
              <div className="stars-row">
                {[...Array(5)].map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    className="star-icon"
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="review-quote">
                "{rev.text}"
              </p>

              <div className="review-footer">
                <span className="firm-name-tag">
                  {rev.firm}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}