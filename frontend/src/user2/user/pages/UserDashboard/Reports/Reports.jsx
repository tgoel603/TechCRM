import "./Reports.css";
import { BarChart3, TrendingUp, Users, Briefcase } from "lucide-react";

const casesByMonth = [
  { month: "Jan", count: 18 }, { month: "Feb", count: 22 }, { month: "Mar", count: 19 },
  { month: "Apr", count: 28 }, { month: "May", count: 31 }, { month: "Jun", count: 24 },
];
const revenueByMonth = [
  { month: "Jan", amount: 420000 }, { month: "Feb", amount: 510000 }, { month: "Mar", amount: 380000 },
  { month: "Apr", amount: 640000 }, { month: "May", amount: 720000 }, { month: "Jun", amount: 840000 },
];
const maxCases = Math.max(...casesByMonth.map(m => m.count));
const maxRevenue = Math.max(...revenueByMonth.map(m => m.amount));

const casesByType = [
  { type: "Corporate", count: 42, color: "#3b82f6" },
  { type: "Family",    count: 18, color: "#10b981" },
  { type: "IP",        count: 24, color: "#8b5cf6" },
  { type: "Criminal",  count: 12, color: "#ef4444" },
  { type: "Real Estate", count: 28, color: "#f59e0b" },
  { type: "Employment", count: 10, color: "#06b6d4" },
];
const maxByType = Math.max(...casesByType.map(t => t.count));

const attorneys = [
  { name: "Advait Kumar",  cases: 52, revenue: "₹ 19.8L", winRate: "84%", bar: 84 },
  { name: "Riya Sinha",   cases: 38, revenue: "₹ 14.4L", winRate: "78%", bar: 78 },
  { name: "Meera Pillai", cases: 44, revenue: "₹ 16.7L", winRate: "81%", bar: 81 },
];

const stats = [
  { label: "Cases (Total)", value: "134", delta: "+18%", icon: <Briefcase size={16} color="#3b82f6" /> },
  { label: "Revenue (YTD)", value: "₹ 42L", delta: "+24%", icon: <TrendingUp size={16} color="#10b981" /> },
  { label: "Total Clients", value: "845", delta: "+12%", icon: <Users size={16} color="#8b5cf6" /> },
  { label: "Tasks Done",  value: "75%", delta: "completion", icon: <BarChart3 size={16} color="#f59e0b" /> },
];

export default function Reports() {
  return (
    <div>
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-card-top">
              <span className="stat-card-label">{s.label}</span>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div style={{ fontSize: 12, color: s.delta.startsWith("-") ? "#ef4444" : "#10b981" }}>{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="content-grid" style={{ marginBottom: 24 }}>
        <div className="panel">
          <div className="panel-title">Cases Opened Per Month</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140 }}>
            {casesByMonth.map((m) => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{m.count}</span>
                <div style={{ width: "100%", height: `${(m.count / maxCases) * 100}px`, background: "hsl(221,83%,53%)", borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
                <span style={{ fontSize: 11, color: "#9ca3af" }}>{m.month}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="panel-title">Revenue Per Month (₹)</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140 }}>
            {revenueByMonth.map((m) => (
              <div key={m.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#374151" }}>{(m.amount / 100000).toFixed(1)}L</span>
                <div style={{ width: "100%", height: `${(m.amount / maxRevenue) * 100}px`, background: "hsl(142,71%,45%)", borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
                <span style={{ fontSize: 11, color: "#9ca3af" }}>{m.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content-grid" style={{ marginBottom: 24 }}>
        <div className="panel">
          <div className="panel-title">Cases by Type</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {casesByType.map((b) => (
              <div key={b.type} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 100, fontSize: 12, color: "#6b7280", flexShrink: 0 }}>{b.type}</span>
                <div style={{ flex: 1, height: 8, background: "#f1f5f9", borderRadius: 99 }}>
                  <div style={{ width: `${(b.count / maxByType) * 100}%`, height: "100%", background: b.color, borderRadius: 99 }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#111827", width: 24, textAlign: "right" }}>{b.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="panel-title">Client Status Breakdown</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { label: "Active",   count: 710, total: 845, color: "#10b981" },
              { label: "Pending",  count: 12,  total: 845, color: "#f59e0b" },
              { label: "Inactive", count: 123, total: 845, color: "#6b7280" },
            ].map((b) => (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 70, fontSize: 12, color: "#6b7280", flexShrink: 0 }}>{b.label}</span>
                <div style={{ flex: 1, height: 8, background: "#f1f5f9", borderRadius: 99 }}>
                  <div style={{ width: `${(b.count / b.total) * 100}%`, height: "100%", background: b.color, borderRadius: 99 }} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#111827", width: 30, textAlign: "right" }}>{b.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">Attorney Performance</div>
        <table className="data-table">
          <thead>
            <tr><th>Attorney</th><th>Cases</th><th>Est. Revenue</th><th>Win Rate</th><th>Performance</th></tr>
          </thead>
          <tbody>
            {attorneys.map((a, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500 }}>{a.name}</td>
                <td>{a.cases}</td>
                <td style={{ fontWeight: 600, color: "#10b981" }}>{a.revenue}</td>
                <td><span className="badge badge-green">{a.winRate}</span></td>
                <td>
                  <div style={{ width: 120, height: 6, background: "#f1f5f9", borderRadius: 99 }}>
                    <div style={{ width: `${a.bar}%`, height: "100%", background: "hsl(221,83%,53%)", borderRadius: 99 }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
