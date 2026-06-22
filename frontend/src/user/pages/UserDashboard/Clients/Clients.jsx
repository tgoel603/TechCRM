import "./Clients.css";
import { useEffect, useMemo, useState } from "react";
import { Mail, Pencil, Phone, Plus, Search, Trash2, X } from "lucide-react";
import { createClient, deleteClient, getClients, updateClient } from "../../../../services/clientService";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid,
} from "recharts";

const initialClients = [
  { id: 1, name: "Sharma & Associates", email: "contact@sharmalaw.in", phone: "+91 98100 11234", type: "Corporate", cases: 8, status: "Active", attorney: "AK", created_at: "2023-01-15" },
  { id: 2, name: "Priya Mehta", email: "priya.mehta@gmail.com", phone: "+91 99200 55678", type: "Individual", cases: 1, status: "Active", attorney: "RS", created_at: "2024-03-10" },
  { id: 3, name: "Tech Ventures Ltd.", email: "legal@techventures.io", phone: "+91 97300 22345", type: "Corporate", cases: 5, status: "Active", attorney: "AK", created_at: "2022-11-22" },
  { id: 4, name: "Rajiv Kumar", email: "rajiv.k@yahoo.com", phone: "+91 96400 33456", type: "Individual", cases: 2, status: "Inactive", attorney: "MP", created_at: "2023-06-05" },
  { id: 5, name: "BuildRight Corp.", email: "info@buildright.co.in", phone: "+91 95500 44567", type: "Corporate", cases: 3, status: "Active", attorney: "RS", created_at: "2024-02-19" },
  { id: 6, name: "Ananya Singh", email: "ananya.singh@hotmail.com", phone: "+91 94600 55678", type: "Individual", cases: 1, status: "Active", attorney: "AK", created_at: "2024-04-08" },
  { id: 7, name: "Nexus Fintech", email: "legal@nexusfintech.com", phone: "+91 93700 66789", type: "Corporate", cases: 6, status: "Active", attorney: "MP", created_at: "2022-08-12" },
  { id: 8, name: "Dr. Harish Nair", email: "harish.nair@gmail.com", phone: "+91 92800 77890", type: "Individual", cases: 1, status: "Pending", attorney: "RS", created_at: "2024-05-03" },
];

const blankForm = { name: "", email: "", phone: "", type: "Individual", status: "Active", attorney: "" };
const avatarColors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4", "#f97316", "#84cc16"];

const getInitials = (name) =>
  name.split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const formatJoined = (value) => {
  if (!value) return "New";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
};

// Monthly client growth data
const clientGrowthData = [
  { month: "Jan", clients: 48, corporate: 20, individual: 28 },
  { month: "Feb", clients: 56, corporate: 24, individual: 32 },
  { month: "Mar", clients: 62, corporate: 27, individual: 35 },
  { month: "Apr", clients: 70, corporate: 31, individual: 39 },
  { month: "May", clients: 79, corporate: 34, individual: 45 },
  { month: "Jun", clients: 88, corporate: 38, individual: 50 },
  { month: "Jul", clients: 94, corporate: 41, individual: 53 },
  { month: "Aug", clients: 102, corporate: 44, individual: 58 },
  { month: "Sep", clients: 110, corporate: 48, individual: 62 },
  { month: "Oct", clients: 120, corporate: 52, individual: 68 },
  { month: "Nov", clients: 130, corporate: 57, individual: 73 },
  { month: "Dec", clients: 140, corporate: 61, individual: 79 },
];

// Cases per client bar data
const casesByClientData = [
  { name: "Sharma & Assoc.", cases: 8 },
  { name: "Nexus Fintech", cases: 6 },
  { name: "Tech Ventures", cases: 5 },
  { name: "BuildRight", cases: 3 },
  { name: "Rajiv Kumar", cases: 2 },
  { name: "Priya Mehta", cases: 1 },
  { name: "Ananya Singh", cases: 1 },
  { name: "Dr. Harish", cases: 1 },
];

const typeColors = { Corporate: "#8b5cf6", Individual: "#3b82f6", Government: "#10b981", NGO: "#f59e0b" };
const statusDonutColors = { Active: "#10b981", Inactive: "#6b7280", Pending: "#f59e0b" };

const ChartTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#fff", border: "1px solid hsl(214,32%,91%)", borderRadius: 8, padding: "8px 12px", fontSize: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 4, color: "#374151" }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, color: p.color }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: p.color, display: "inline-block" }} />
            {p.name}: <strong style={{ marginLeft: 2 }}>{p.value}</strong>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Clients() {
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [form, setForm] = useState(blankForm);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let ignore = false;
    const loadClients = async () => {
      setIsLoading(true);
      try {
        const data = await getClients();
        if (!ignore) { setClients(data); setMessage(""); }
      } catch {
        if (!ignore) setMessage("Backend se clients load nahi hue. Abhi sample data dikh raha hai.");
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };
    loadClients();
    return () => { ignore = true; };
  }, []);

  const filtered = useMemo(
    () => clients.filter((c) =>
      (filter === "All" || c.status === filter) &&
      [c.name, c.email, c.phone].join(" ").toLowerCase().includes(search.toLowerCase())
    ),
    [clients, filter, search]
  );

  const stats = useMemo(() => {
    const active = clients.filter((c) => c.status === "Active").length;
    const inactive = clients.filter((c) => c.status === "Inactive").length;
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const newThisMonth = clients.filter((c) => {
      const d = new Date(c.created_at);
      return !Number.isNaN(d.getTime()) && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    }).length;
    return [
      { label: "Total Clients", value: clients.length, color: "#3b82f6" },
      { label: "Active", value: active, color: "#10b981" },
      { label: "New This Month", value: newThisMonth, color: "#f59e0b" },
      { label: "Inactive", value: inactive, color: "#6b7280" },
    ];
  }, [clients]);

  // Derived chart data from live clients
  const typeDistribution = useMemo(() => {
    const counts = {};
    clients.forEach((c) => { counts[c.type] = (counts[c.type] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value, color: typeColors[name] || "#94a3b8" }));
  }, [clients]);

  const statusDistribution = useMemo(() => {
    const counts = {};
    clients.forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value, color: statusDonutColors[name] || "#94a3b8" }));
  }, [clients]);

  const openAddModal = () => { setEditingClient(null); setForm(blankForm); setMessage(""); setShowModal(true); };
  const openEditModal = (client) => {
    setEditingClient(client);
    setForm({ name: client.name || "", email: client.email || "", phone: client.phone || "", type: client.type || "Individual", status: client.status || "Active", attorney: client.attorney || "" });
    setMessage(""); setShowModal(true);
  };
  const closeModal = () => { setShowModal(false); setEditingClient(null); setForm(blankForm); setIsSaving(false); };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) { setMessage("Name, email aur phone required hain."); return; }
    setIsSaving(true); setMessage("");
    try {
      if (editingClient) {
        const updated = await updateClient(editingClient.id, form);
        setClients((prev) => prev.map((c) => (c.id === editingClient.id ? { ...c, ...updated } : c)));
        setMessage("Client update ho gaya.");
      } else {
        const created = await createClient(form);
        setClients((prev) => [{ ...created, cases: 0 }, ...prev]);
        setMessage("Client add ho gaya.");
      }
      closeModal();
    } catch {
      const fallback = { ...editingClient, ...form, id: editingClient?.id || Date.now(), cases: editingClient?.cases || 0, created_at: editingClient?.created_at || new Date().toISOString() };
      setClients((prev) => editingClient ? prev.map((c) => (c.id === editingClient.id ? fallback : c)) : [fallback, ...prev]);
      setMessage("Backend save nahi hua, lekin UI me change add kar diya gaya hai.");
      closeModal();
    } finally { setIsSaving(false); }
  };

  const handleDelete = async (client) => {
    if (!window.confirm(`${client.name} ko delete karna hai?`)) return;
    setClients((prev) => prev.filter((item) => item.id !== client.id));
    try { await deleteClient(client.id); setMessage("Client delete ho gaya."); }
    catch { setMessage("Backend delete nahi hua, lekin UI se client remove kar diya gaya hai."); }
  };

  return (
    <div>
      {/* ── Modal ── */}
      {showModal && (
        <div className="client-modal-backdrop">
          <form className="client-modal" onSubmit={handleSubmit}>
            <div className="client-modal-header">
              <h3>{editingClient ? "Edit Client" : "Add Client"}</h3>
              <button type="button" className="client-icon-btn" onClick={closeModal} aria-label="Close form"><X size={18} /></button>
            </div>
            <div className="client-form-grid">
              <label><span>Name *</span><input className="form-input" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="Client name" /></label>
              <label><span>Email *</span><input className="form-input" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} placeholder="client@email.com" /></label>
              <label><span>Phone *</span><input className="form-input" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} placeholder="+91 9XXXXXXXXX" /></label>
              <label><span>Attorney</span><input className="form-input" value={form.attorney} onChange={(e) => setForm((p) => ({ ...p, attorney: e.target.value }))} placeholder="AK" maxLength={24} /></label>
              <label><span>Type</span>
                <select className="form-select" value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}>
                  <option>Individual</option><option>Corporate</option><option>Government</option><option>NGO</option>
                </select>
              </label>
              <label><span>Status</span>
                <select className="form-select" value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}>
                  <option>Active</option><option>Inactive</option><option>Pending</option>
                </select>
              </label>
            </div>
            <div className="client-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={isSaving}>{isSaving ? "Saving..." : editingClient ? "Update Client" : "Add Client"}</button>
            </div>
          </form>
        </div>
      )}

      {/* ── Toolbar ── */}
      <div className="clients-toolbar">
        <div className="clients-search-wrap">
          <Search size={15} className="clients-search-icon" />
          <input className="clients-search-input" placeholder="Search clients by name, email, phone..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="clients-filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option><option>Active</option><option>Inactive</option><option>Pending</option>
        </select>
        <button className="btn btn-primary" onClick={openAddModal}><Plus size={15} /> Add Client</button>
      </div>
{/* 
      {message && <div className="client-message">{message}</div>} */}

      {/* ── Stat Cards ── */}
      <div className="stats-grid clients-stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label} style={{ padding: "14px 18px" }}>
            <span className="stat-card-label">{stat.label}</span>
            <div className="stat-card-value" style={{ color: stat.color, fontSize: 22 }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div className="clients-charts-grid">
        {/* Client Growth Area Chart */}
        <div className="panel clients-chart-panel">
          <div className="clients-chart-title">
            Client Growth (2024)
            <div className="clients-chart-legend">
              {[{ label: "Corporate", color: "#8b5cf6" }, { label: "Individual", color: "#3b82f6" }].map((l) => (
                <span key={l.label} className="clients-legend-item">
                  <span className="clients-legend-dot" style={{ background: l.color }} />{l.label}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={clientGrowthData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="gradCorp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradInd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,94%)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area type="monotone" dataKey="corporate" name="Corporate" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradCorp)" />
              <Area type="monotone" dataKey="individual" name="Individual" stroke="#3b82f6" strokeWidth={2} fill="url(#gradInd)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cases Per Client Bar Chart */}
        <div className="panel clients-chart-panel">
          <div className="clients-chart-title">Cases per Client</div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={casesByClientData} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 0 }} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,94%)" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} width={90} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="cases" name="Cases" radius={[0, 4, 4, 0]}
                fill="url(#gradBar)"
              >
                {casesByClientData.map((_, i) => (
                  <Cell key={i} fill={avatarColors[i % avatarColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Type Distribution Donut */}
        <div className="panel clients-chart-panel">
          <div className="clients-chart-title">Client Type Mix</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={typeDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={62} paddingAngle={3} dataKey="value">
                  {typeDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v} clients`, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="clients-donut-legend">
              {typeDistribution.map((d) => (
                <div key={d.name} className="clients-donut-legend-item">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0, display: "inline-block" }} />
                  <span style={{ color: "#374151", fontWeight: 500 }}>{d.name}</span>
                  <span style={{ color: "#9ca3af", marginLeft: "auto" }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Distribution Donut */}
        <div className="panel clients-chart-panel">
          <div className="clients-chart-title">Status Overview</div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={statusDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={62} paddingAngle={3} dataKey="value">
                  {statusDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v} clients`, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="clients-donut-legend">
              {statusDistribution.map((d) => (
                <div key={d.name} className="clients-donut-legend-item">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: d.color, flexShrink: 0, display: "inline-block" }} />
                  <span style={{ color: "#374151", fontWeight: 500 }}>{d.name}</span>
                  <span style={{ color: "#9ca3af", marginLeft: "auto" }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="panel clients-table-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 20 }}>Client</th>
              <th>Contact</th>
              <th>Type</th>
              <th>Cases</th>
              <th>Status</th>
              <th>Attorney</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((client, index) => (
              <tr key={client.id}>
                <td style={{ paddingLeft: 20 }}>
                  <div className="client-name-cell">
                    <div className="avatar-sm" style={{ background: avatarColors[index % avatarColors.length] }}>{getInitials(client.name)}</div>
                    <div className="client-name-text">{client.name}</div>
                  </div>
                </td>
                <td>
                  <div className="client-contact-cell">
                    <span className="client-contact-row"><Mail size={11} /> {client.email}</span>
                    <span className="client-contact-row"><Phone size={11} /> {client.phone}</span>
                  </div>
                </td>
                <td><span className={`badge ${client.type === "Corporate" ? "badge-purple" : "badge-blue"}`}>{client.type}</span></td>
                <td style={{ fontWeight: 600 }}>{client.cases || 0}</td>
                <td>
                  <span className={`badge ${client.status === "Active" ? "badge-green" : client.status === "Pending" ? "badge-orange" : "badge-gray"}`}>
                    {client.status}
                  </span>
                </td>
                <td>
                  <div className="avatar-sm" style={{ background: avatarColors[(index + 2) % avatarColors.length] }}>
                    {(client.attorney || "NA").slice(0, 2).toUpperCase()}
                  </div>
                </td>
                <td style={{ color: "#6b7280", fontSize: 12 }}>{formatJoined(client.created_at)}</td>
                <td>
                  <div className="client-action-buttons">
                    <button className="btn btn-secondary client-table-btn" onClick={() => openEditModal(client)}><Pencil size={13} /> Edit</button>
                    <button className="btn client-delete-btn client-table-btn" onClick={() => handleDelete(client)}><Trash2 size={13} /> Delete</button>
                  </div>
                </td>
              </tr>
            ))}
            {!isLoading && filtered.length === 0 && (
              <tr><td colSpan="8"><div className="client-empty-state">No clients found.</div></td></tr>
            )}
            {isLoading && (
              <tr><td colSpan="8"><div className="client-empty-state">Loading clients...</div></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
