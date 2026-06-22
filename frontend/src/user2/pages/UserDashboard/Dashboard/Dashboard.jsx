import "./Dashboard.css";
import { Users, Briefcase, Gavel, FileText, TrendingUp, CheckSquare, TrendingDown } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid
} from "recharts";

const statusMap = { Active: "badge-blue", Pending: "badge-orange", Closed: "badge-gray" };
const priorityMap = { High: "badge-red", Medium: "badge-orange", Low: "badge-green" };
const avatarColors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444"];

const recentCases = [
  { id: "C-2024-089", client: "Sharma & Associates", type: "Corporate", status: "Active", attorney: "Advait Kumar" },
  { id: "C-2024-088", client: "Priya Mehta", type: "Family", status: "Pending", attorney: "Riya Sinha" },
  { id: "C-2024-087", client: "Tech Ventures Ltd.", type: "IP", status: "Active", attorney: "Advait Kumar" },
  { id: "C-2024-086", client: "Rajiv Kumar", type: "Criminal", status: "Closed", attorney: "Meera Pillai" },
  { id: "C-2024-085", client: "BuildRight Corp.", type: "Real Estate", status: "Active", attorney: "Riya Sinha" },
];

const upcomingHearings = [
  { id: "H-089", court: "Delhi High Court", case: "C-2024-089", time: "10:00 AM", date: "Jun 22, 2024", status: "Upcoming" },
  { id: "H-088", court: "Delhi High Court", case: "C-2024-083", time: "2:30 PM", date: "Jun 23, 2024", status: "Upcoming" },
  { id: "H-087", court: "Supreme Court", case: "C-2024-087", time: "11:00 AM", date: "Jun 25, 2024", status: "Upcoming" },
];

const tasks = [
  { id: 1, title: "File motion for Sharma case", due: "Jun 22", priority: "High", done: false },
  { id: 2, title: "Review NDA draft - TechVentures", due: "Jun 23", priority: "High", done: false },
  { id: 3, title: "Client meeting - Priya Mehta", due: "Jun 24", priority: "Medium", done: true },
  { id: 4, title: "Submit compliance report - Nexus", due: "Jun 25", priority: "Medium", done: false },
];

// Sparkline data for stat cards
const sparklineClients = [60,72,65,80,74,88,91,84,95,98,92,100];
const sparklineCases   = [30,42,38,55,50,60,58,72,65,80,78,98];
const sparklineHearings= [10,14,12,18,15,22,19,25,21,28,24,28];
const sparklineDocs    = [800,950,1100,1300,1450,1600,1800,2000,2150,2300,2400,2491];

const stats = [
  { label: "Total Clients", value: "845", change: "710 active", trend: "+12%", up: true, icon: <Users size={18} />, color: "#3b82f6", bg: "#eff6ff", spark: sparklineClients },
  { label: "Active Cases",  value: "98",  change: "22 pending", trend: "+8%",  up: true, icon: <Briefcase size={18} />, color: "#10b981", bg: "#f0fdf4", spark: sparklineCases },
  { label: "Hearings",      value: "28",  change: "12 upcoming", trend: "+4%", up: true, icon: <Gavel size={18} />, color: "#f59e0b", bg: "#fffbeb", spark: sparklineHearings },
  { label: "Documents",     value: "2,491", change: "48 contracts", trend: "+6%", up: true, icon: <FileText size={18} />, color: "#8b5cf6", bg: "#f5f3ff", spark: sparklineDocs },
];

// Monthly case performance data
const casePerformanceData = [
  { month: "Jan", won: 8,  filed: 12, closed: 5 },
  { month: "Feb", won: 12, filed: 15, closed: 8 },
  { month: "Mar", won: 10, filed: 18, closed: 11 },
  { month: "Apr", won: 15, filed: 22, closed: 14 },
  { month: "May", won: 18, filed: 20, closed: 16 },
  { month: "Jun", won: 22, filed: 26, closed: 19 },
  { month: "Jul", won: 20, filed: 24, closed: 18 },
  { month: "Aug", won: 25, filed: 28, closed: 22 },
  { month: "Sep", won: 28, filed: 30, closed: 24 },
  { month: "Oct", won: 30, filed: 32, closed: 27 },
  { month: "Nov", won: 26, filed: 29, closed: 23 },
  { month: "Dec", won: 35, filed: 38, closed: 30 },
];

// Case type distribution for donut chart
const caseTypeData = [
  { name: "Corporate", value: 32, color: "#3b82f6" },
  { name: "Family",    value: 18, color: "#10b981" },
  { name: "Criminal",  value: 24, color: "#ef4444" },
  { name: "IP",        value: 14, color: "#8b5cf6" },
  { name: "Real Estate", value: 12, color: "#f59e0b" },
];

// Monthly billing data
const billingData = [
  { month: "Jan", billed: 420, collected: 360 },
  { month: "Feb", billed: 510, collected: 430 },
  { month: "Mar", billed: 480, collected: 400 },
  { month: "Apr", billed: 620, collected: 530 },
  { month: "May", billed: 590, collected: 510 },
  { month: "Jun", billed: 710, collected: 620 },
];

const quickStats = [
  { label: "Cases Won (2024)", value: "78%", bar: 78, color: "#10b981" },
  { label: "Tasks Completion",  value: "75%", bar: 75, color: "#3b82f6" },
  { label: "Client Satisfaction", value: "94%", bar: 94, color: "#8b5cf6" },
  { label: "Billing Collected", value: "83%", bar: 83, color: "#f59e0b" },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#fff", border: "1px solid hsl(214,32%,91%)", borderRadius: 8, padding: "8px 12px", fontSize: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4, color: "#374151" }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, display: "flex", gap: 6, alignItems: "center" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
            {p.name}: <strong>{p.value}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div>
      {/* ── Stat Cards with sparklines ── */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-card-top">
              <span className="stat-card-label">{s.label}</span>
              <div className="stat-card-icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div className="stat-card-change">
                {s.up
                  ? <TrendingUp size={12} style={{ display: "inline", marginRight: 4 }} />
                  : <TrendingDown size={12} style={{ display: "inline", marginRight: 4 }} />}
                {s.change}
                <span style={{ marginLeft: 6, color: s.up ? "#10b981" : "#ef4444", fontWeight: 700 }}>{s.trend}</span>
              </div>
              <div style={{ width: 72, height: 32 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={s.spark.map((v, idx) => ({ v }))}>
                    <Line type="monotone" dataKey="v" stroke={s.color} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Case Performance Area Chart + Case Type Donut ── */}
      <div className="content-grid" style={{ gridTemplateColumns: "1.6fr 1fr", marginBottom: 20 }}>
        <div className="panel">
          <div className="panel-title">
            Case Performance (2024)
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {[{ label: "Won", color: "#10b981" }, { label: "Filed", color: "#3b82f6" }, { label: "Closed", color: "#8b5cf6" }].map(l => (
                <span key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#6b7280", fontWeight: 500 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: l.color, display: "inline-block" }} />{l.label}
                </span>
              ))}
              <span className="panel-title-link">View all</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={casePerformanceData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradWon" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradFiled" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradClosed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,94%)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="filed"  name="Filed"  stroke="#3b82f6" strokeWidth={2} fill="url(#gradFiled)"  />
              <Area type="monotone" dataKey="won"    name="Won"    stroke="#10b981" strokeWidth={2} fill="url(#gradWon)"    />
              <Area type="monotone" dataKey="closed" name="Closed" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradClosed)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <div className="panel-title">Case Type Distribution</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={caseTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={78} paddingAngle={3} dataKey="value">
                  {caseTypeData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v} cases`, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", width: "100%", marginTop: 4 }}>
              {caseTypeData.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                  <span style={{ color: "#374151", fontWeight: 500 }}>{d.name}</span>
                  <span style={{ color: "#9ca3af", marginLeft: "auto" }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Recent Cases + Upcoming Hearings ── */}
      <div className="content-grid" style={{ gridTemplateColumns: "1.4fr 1fr", marginBottom: 20 }}>
        <div className="panel">
          <div className="panel-title">
            Recent Cases
            <span className="panel-title-link">View all</span>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>Case ID</th><th>Client</th><th>Type</th><th>Status</th><th>Attorney</th></tr>
            </thead>
            <tbody>
              {recentCases.map((c, i) => (
                <tr key={c.id}>
                  <td style={{ fontFamily: "monospace", fontSize: 12, color: "#6b7280" }}>{c.id}</td>
                  <td style={{ fontWeight: 500 }}>{c.client}</td>
                  <td>{c.type}</td>
                  <td><span className={`badge ${statusMap[c.status] || "badge-gray"}`}>{c.status}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div className="avatar-sm" style={{ background: avatarColors[i % avatarColors.length] }}>
                        {c.attorney.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <span style={{ fontSize: 12, color: "#6b7280" }}>{c.attorney}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <div className="panel-title">
            Upcoming Hearings
            <span className="panel-title-link">View all</span>
          </div>
          {upcomingHearings.map((h) => (
            <div key={h.id} className="list-item">
              <div style={{ width: 40, height: 40, background: "hsl(221,83%,95%)", borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: "hsl(221,83%,53%)", lineHeight: 1 }}>{h.date.split(" ")[1]}</span>
                <span style={{ fontSize: 9, color: "hsl(221,83%,53%)", textTransform: "uppercase" }}>{h.date.split(" ")[0]}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div className="list-item-title">{h.court}</div>
                <div className="list-item-sub">{h.case} · {h.time}</div>
              </div>
              <span className="badge badge-blue">{h.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Monthly Billing Bar Chart + Tasks + Quick Stats ── */}
      <div className="content-grid" style={{ gridTemplateColumns: "1.2fr 1fr 1fr" }}>
        <div className="panel">
          <div className="panel-title">
            Monthly Billing (₹ thousands)
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {[{ label: "Billed", color: "#3b82f6" }, { label: "Collected", color: "#10b981" }].map(l => (
                <span key={l.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#6b7280", fontWeight: 500 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: l.color, display: "inline-block" }} />{l.label}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={billingData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={14} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,94%)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="billed"    name="Billed"    fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <div className="panel-title">
            Tasks
            <span className="panel-title-link">View all</span>
          </div>
          {tasks.map((t) => (
            <div key={t.id} className="list-item" style={{ opacity: t.done ? 0.5 : 1 }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, border: t.done ? "none" : "2px solid hsl(214,32%,80%)", background: t.done ? "hsl(142,71%,45%)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {t.done && <CheckSquare size={12} color="white" />}
              </div>
              <div style={{ flex: 1 }}>
                <div className="list-item-title" style={{ textDecoration: t.done ? "line-through" : "none" }}>{t.title}</div>
                <div className="list-item-sub">Due: {t.due}</div>
              </div>
              <span className={`badge ${priorityMap[t.priority]}`}>{t.priority}</span>
            </div>
          ))}
        </div>

        <div className="panel">
          <div className="panel-title">Quick Stats</div>
          {quickStats.map((item, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                <span style={{ color: "#374151" }}>{item.label}</span>
                <span style={{ color: item.color }}>{item.value}</span>
              </div>
              <div style={{ height: 6, background: "#f3f4f6", borderRadius: 99 }}>
                <div style={{ height: 6, width: `${item.bar}%`, background: item.color, borderRadius: 99 }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, padding: "12px 16px", background: "#eff6ff", borderRadius: 10, fontSize: 13, color: "#1d4ed8", fontWeight: 600 }}>
            📅 {upcomingHearings.length} hearings scheduled · {tasks.filter(t => !t.done).length} tasks pending
          </div>
        </div>
      </div>
    </div>
  );
}