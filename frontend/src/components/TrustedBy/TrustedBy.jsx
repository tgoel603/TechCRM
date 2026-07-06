import "./TrustedBy.css";

const companies = [
  "Google",
  "Microsoft",
  "Slack",
  "Stripe",
  "Notion",
  "Zoom",
  "Shopify",
  "HubSpot",
];

export default function TrustedBy() {
  return (
    <section className="trusted-section">

      <div className="orb orb-left"></div>
      <div className="orb orb-right"></div>

      <div className="trusted-container">

        <div className="trusted-label">
          <span className="pulse-dot"></span>
          TRUSTED BY 50,000+ BUSINESSES
        </div>

        <h2 className="trusted-heading">
          The CRM powering
          <span> ambitious teams</span>
        </h2>

        <p className="trusted-subtitle">
          Streamline sales, automate workflows, and build stronger
          customer relationships with a CRM trusted by modern teams.
        </p>

        <div className="floating-badges">
          <span>99.9% Uptime</span>
          <span>Enterprise Security</span>
          <span>24/7 Support</span>
        </div>

        <div className="marquee-wrapper">
          <div className="marquee-track">

            {[...companies, ...companies].map((company, index) => (
              <div key={index} className="logo-chip">
                {company}
              </div>
            ))}

          </div>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h3>50K+</h3>
            <p>Active Users</p>
          </div>

          <div className="stat-card">
            <h3>2M+</h3>
            <p>Leads Managed</p>
          </div>

          <div className="stat-card">
            <h3>99.9%</h3>
            <p>Platform Uptime</p>
          </div>

        </div>

      </div>

    </section>
  );
}