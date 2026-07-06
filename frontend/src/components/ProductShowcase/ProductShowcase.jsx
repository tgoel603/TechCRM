import "./ProductShowcase.css";
import {
  FiTrendingUp,
  FiUsers,
  FiBarChart2,
  FiCheckCircle,
} from "react-icons/fi";

export default function ProductShowcase() {
  return (
    <section className="product-showcase-section">
      <div className="product-showcase-container">

        <div className="showcase-header">
          <span className="showcase-badge">
            PRODUCT OVERVIEW
          </span>

          <h2>
            Everything your sales team needs,
            <span> in one workspace.</span>
          </h2>

          <p>
            Track leads, automate workflows, monitor revenue,
            and close deals faster with a CRM built for
            modern growing businesses.
          </p>
        </div>

        <div className="showcase-grid">

          {/* LEFT CONTENT */}

          <div className="showcase-content">

            <div className="feature-card">
              <FiUsers />
              <div>
                <h4>Lead Management</h4>
                <p>
                  Organize, track and nurture every lead from
                  first contact to conversion.
                </p>
              </div>
            </div>

            <div className="feature-card">
              <FiTrendingUp />
              <div>
                <h4>Sales Pipeline</h4>
                <p>
                  Visualize opportunities and forecast revenue
                  with real-time pipeline tracking.
                </p>
              </div>
            </div>

            <div className="feature-card">
              <FiBarChart2 />
              <div>
                <h4>Advanced Analytics</h4>
                <p>
                  Gain actionable insights with detailed
                  reports and dashboards.
                </p>
              </div>
            </div>

            <div className="feature-card">
              <FiCheckCircle />
              <div>
                <h4>Workflow Automation</h4>
                <p>
                  Automate repetitive tasks and focus on
                  growing your business.
                </p>
              </div>
            </div>

          </div>

          {/* DASHBOARD */}

          <div className="crm-dashboard-wrapper">

            <div className="floating-card revenue-card">
              <h5>Revenue Growth</h5>
              <span>+43%</span>
            </div>

            <div className="floating-card lead-card">
              <h5>New Leads</h5>
              <span>2,483</span>
            </div>

            <div className="dashboard-window">

              <div className="dashboard-topbar">
                <div className="window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="dashboard-search">
                  techcrm.app/dashboard
                </div>
              </div>

              <div className="dashboard-body">

                <div className="dashboard-sidebar">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>

                <div className="dashboard-main">

                  <div className="dashboard-stats">
                    <div className="stat-box">
                      <h4>$124K</h4>
                      <p>Monthly Revenue</p>
                    </div>

                    <div className="stat-box">
                      <h4>3,842</h4>
                      <p>Active Leads</p>
                    </div>

                    <div className="stat-box">
                      <h4>86%</h4>
                      <p>Conversion Rate</p>
                    </div>
                  </div>

                  <div className="chart-placeholder">
                    <div className="chart-line"></div>
                  </div>

                  <div className="pipeline">
                    <div className="pipeline-card"></div>
                    <div className="pipeline-card"></div>
                    <div className="pipeline-card"></div>
                    <div className="pipeline-card"></div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}