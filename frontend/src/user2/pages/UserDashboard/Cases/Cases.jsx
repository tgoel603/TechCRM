import "./Cases.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const initialCases = [
  { id: "C-2024-089", title: "Sharma Merger Dispute", client: "Sharma & Associates", type: "Corporate", status: "Active", priority: "High", attorney: "Advait Kumar", opened: "2024-06-01", hearing: "2024-06-22" },
  { id: "C-2024-088", title: "Mehta Divorce Proceedings", client: "Priya Mehta", type: "Family", status: "Pending", priority: "Medium", attorney: "Riya Sinha", opened: "2024-05-28", hearing: "2024-07-05" },
  { id: "C-2024-087", title: "TechVentures IP Infringement", client: "Tech Ventures Ltd.", type: "IP", status: "Active", priority: "High", attorney: "Advait Kumar", opened: "2024-05-20", hearing: "2024-06-25" },
  { id: "C-2024-086", title: "Kumar Criminal Defense", client: "Rajiv Kumar", type: "Criminal", status: "Closed", priority: "High", attorney: "Meera Pillai", opened: "2024-04-10", hearing: "" },
  { id: "C-2024-085", title: "BuildRight Property Dispute", client: "BuildRight Corp.", type: "Real Estate", status: "Active", priority: "Medium", attorney: "Riya Sinha", opened: "2024-04-03", hearing: "2024-07-12" },
  { id: "C-2024-084", title: "Singh Employment Matter", client: "Ananya Singh", type: "Employment", status: "Active", priority: "Low", attorney: "Advait Kumar", opened: "2024-03-18", hearing: "2024-07-01" },
  { id: "C-2024-083", title: "Nexus Fintech Compliance", client: "Nexus Fintech", type: "Corporate", status: "Active", priority: "High", attorney: "Meera Pillai", opened: "2024-03-05", hearing: "2024-06-30" },
];

const blankForm = {
  id: "",
  title: "",
  client: "",
  type: "Corporate",
  status: "Active",
  priority: "Medium",
  attorney: "",
  opened: "",
  hearing: "",
};

const statusMap = { Active: "badge-blue", Pending: "badge-orange", Closed: "badge-gray" };
const priorityMap = { High: "badge-red", Medium: "badge-orange", Low: "badge-green" };
const typeColors = {
  Corporate: "badge-purple",
  Family: "badge-blue",
  IP: "badge-green",
  Criminal: "badge-red",
  "Real Estate": "badge-orange",
  Employment: "badge-gray",
};

const createCaseId = () => `C-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`;

const PIE_COLORS = ["#2563eb", "#f59e0b", "#9ca3af", "#16a34a"];
const TYPE_COLORS = ["#7c3aed", "#2563eb", "#16a34a", "#dc2626", "#f59e0b", "#6b7280"];

// Animates a number from 0 up to its target value whenever the value changes.
function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);
  const fromRef = useRef(0);

  useEffect(() => {
    fromRef.current = value;
    startRef.current = null;
    let frame;

    const step = (timestamp) => {
      if (startRef.current === null) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(fromRef.current + (target - fromRef.current) * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return value;
}

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" });
};

function AnimatedStatCard({ stat, index }) {
  const animatedValue = useCountUp(stat.value);
  return (
    <div
      className="stat-card cases-stat-card"
      style={{ padding: "14px 18px", animationDelay: `${index * 70}ms` }}
    >
      <span className="stat-card-label">{stat.label}</span>
      <div className="stat-card-value" style={{ fontSize: 22 }}>
        {animatedValue}
      </div>
    </div>
  );
}

export default function Cases() {
  const [cases, setCases] = useState(initialCases);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [form, setForm] = useState(blankForm);
  const [message, setMessage] = useState("");

  const filtered = useMemo(
    () =>
      cases.filter(
        (item) =>
          (statusFilter === "All" || item.status === statusFilter) &&
          [item.id, item.title, item.client, item.attorney]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [cases, search, statusFilter]
  );

  const stats = useMemo(
    () => [
      { label: "Total Cases", value: cases.length },
      { label: "Active", value: cases.filter((item) => item.status === "Active").length },
      { label: "Pending", value: cases.filter((item) => item.status === "Pending").length },
      { label: "Closed", value: cases.filter((item) => item.status === "Closed").length },
    ],
    [cases]
  );

  const statusChartData = useMemo(
    () =>
      ["Active", "Pending", "Closed"].map((status) => ({
        name: status,
        value: cases.filter((item) => item.status === status).length,
      })),
    [cases]
  );

  const typeChartData = useMemo(() => {
    const counts = {};
    cases.forEach((item) => {
      counts[item.type] = (counts[item.type] || 0) + 1;
    });
    return Object.entries(counts).map(([type, value]) => ({ name: type, value }));
  }, [cases]);

  const openAddModal = () => {
    setEditingCase(null);
    setForm({ ...blankForm, id: createCaseId(), opened: new Date().toISOString().slice(0, 10) });
    setMessage("");
    setShowModal(true);
  };

  const openEditModal = (caseItem) => {
    setEditingCase(caseItem);
    setForm({
      id: caseItem.id || "",
      title: caseItem.title || "",
      client: caseItem.client || "",
      type: caseItem.type || "Corporate",
      status: caseItem.status || "Active",
      priority: caseItem.priority || "Medium",
      attorney: caseItem.attorney || "",
      opened: caseItem.opened || "",
      hearing: caseItem.hearing || "",
    });
    setMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCase(null);
    setForm(blankForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.id.trim() || !form.title.trim() || !form.client.trim()) {
      setMessage("Case ID, title aur client required hain.");
      return;
    }

    if (editingCase) {
      setCases((prev) => prev.map((item) => (item.id === editingCase.id ? form : item)));
      setMessage("Case update ho gaya.");
    } else {
      setCases((prev) => [form, ...prev]);
      setMessage("New case add ho gaya.");
    }

    closeModal();
  };

  const handleDelete = (caseItem) => {
    const confirmed = window.confirm(`${caseItem.title} delete karna hai?`);
    if (!confirmed) return;

    setCases((prev) => prev.filter((item) => item.id !== caseItem.id));
    setMessage("Case delete ho gaya.");
  };

  return (
    <div>
      {showModal && (
        <div className="case-modal-backdrop">
          <form className="case-modal case-modal-anim" onSubmit={handleSubmit}>
            <div className="case-modal-header">
              <h3>{editingCase ? "Edit Case" : "New Case"}</h3>
              <button type="button" className="case-icon-btn" onClick={closeModal} aria-label="Close form">
                <X size={18} />
              </button>
            </div>

            <div className="case-form-grid">
              <label>
                <span>Case ID *</span>
                <input className="form-input" value={form.id} onChange={(event) => setForm((prev) => ({ ...prev, id: event.target.value }))} placeholder="C-2026-101" />
              </label>
              <label>
                <span>Title *</span>
                <input className="form-input" value={form.title} onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))} placeholder="Matter title" />
              </label>
              <label>
                <span>Client *</span>
                <input className="form-input" value={form.client} onChange={(event) => setForm((prev) => ({ ...prev, client: event.target.value }))} placeholder="Client name" />
              </label>
              <label>
                <span>Attorney</span>
                <input className="form-input" value={form.attorney} onChange={(event) => setForm((prev) => ({ ...prev, attorney: event.target.value }))} placeholder="Attorney name" />
              </label>
              <label>
                <span>Type</span>
                <select className="form-select" value={form.type} onChange={(event) => setForm((prev) => ({ ...prev, type: event.target.value }))}>
                  <option>Corporate</option>
                  <option>Family</option>
                  <option>IP</option>
                  <option>Criminal</option>
                  <option>Real Estate</option>
                  <option>Employment</option>
                </select>
              </label>
              <label>
                <span>Status</span>
                <select className="form-select" value={form.status} onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value }))}>
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Closed</option>
                </select>
              </label>
              <label>
                <span>Priority</span>
                <select className="form-select" value={form.priority} onChange={(event) => setForm((prev) => ({ ...prev, priority: event.target.value }))}>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </label>
              <label>
                <span>Opened</span>
                <input className="form-input" type="date" value={form.opened} onChange={(event) => setForm((prev) => ({ ...prev, opened: event.target.value }))} />
              </label>
              <label>
                <span>Next Hearing</span>
                <input className="form-input" type="date" value={form.hearing} onChange={(event) => setForm((prev) => ({ ...prev, hearing: event.target.value }))} />
              </label>
            </div>

            <div className="case-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingCase ? "Update Case" : "Add Case"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="cases-toolbar">
        <div className="cases-search-wrap">
          <Search size={15} className="cases-search-icon" />
          <input
            className="cases-search-input"
            placeholder="Search cases by ID, title, client..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <select className="cases-filter-select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option>All</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={15} /> New Case
        </button>
      </div>

      {message && <div className="case-message">{message}</div>}

      <div className="stats-grid cases-stats-grid">
        {stats.map((stat, index) => (
          <AnimatedStatCard key={stat.label} stat={stat} index={index} />
        ))}
      </div>

      <div className="cases-charts-grid">
        <div className="panel cases-chart-panel">
          <div className="cases-chart-title">Cases by Status</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={statusChartData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 32%, 91%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 16%, 47%)" }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "hsl(215, 16%, 47%)" }} axisLine={false} tickLine={false} width={28} />
              <Tooltip cursor={{ fill: "hsl(213, 27%, 97%)" }} contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid hsl(214, 32%, 91%)" }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={900} animationEasing="ease-out">
                {statusChartData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel cases-chart-panel">
          <div className="cases-chart-title">Cases by Type</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={typeChartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={75}
                paddingAngle={3}
                animationDuration={900}
                animationEasing="ease-out"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {typeChartData.map((entry, index) => (
                  <Cell key={entry.name} fill={TYPE_COLORS[index % TYPE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid hsl(214, 32%, 91%)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel cases-table-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 20 }}>Case ID</th>
              <th>Title / Client</th>
              <th>Type</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Attorney</th>
              <th>Next Hearing</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((caseItem, index) => (
              <tr key={caseItem.id} className="case-row-anim" style={{ animationDelay: `${index * 35}ms` }}>
                <td className="case-id-cell" style={{ paddingLeft: 20 }}>{caseItem.id}</td>
                <td>
                  <div className="case-title-cell">
                    <div className="case-title-main">{caseItem.title}</div>
                    <div className="case-title-client">{caseItem.client}</div>
                  </div>
                </td>
                <td><span className={`badge ${typeColors[caseItem.type] || "badge-gray"}`}>{caseItem.type}</span></td>
                <td><span className={`badge ${statusMap[caseItem.status] || "badge-gray"}`}>{caseItem.status}</span></td>
                <td><span className={`badge ${priorityMap[caseItem.priority] || "badge-gray"}`}>{caseItem.priority}</span></td>
                <td style={{ fontSize: 13 }}>{caseItem.attorney || "-"}</td>
                <td style={{ fontSize: 12, color: "#6b7280" }}>{formatDate(caseItem.hearing)}</td>
                <td>
                  <div className="case-action-buttons">
                    <button className="btn btn-secondary case-table-btn" onClick={() => openEditModal(caseItem)}>
                      <Pencil size={13} /> Edit
                    </button>
                    <button className="btn case-delete-btn case-table-btn" onClick={() => handleDelete(caseItem)}>
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="8">
                  <div className="case-empty-state">No cases found.</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}