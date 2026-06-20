import "./Billing.css";
import { useState } from "react";
import { CreditCard, TrendingUp, Clock, Plus, Download, X } from "lucide-react";

const statusMap = { Pending: "badge-orange", Paid: "badge-green", Overdue: "badge-red", Draft: "badge-gray" };

const initialInvoices = [
  { id: "INV-2024-041", client: "Sharma & Associates", amount: "₹ 1,20,000", due: "Jun 25, 2024", status: "Pending", services: "M&A Legal Advisory - June 2024" },
  { id: "INV-2024-040", client: "Tech Ventures Ltd.", amount: "₹ 85,000", due: "Jun 20, 2024", status: "Paid", services: "IP Litigation - May 2024" },
  { id: "INV-2024-039", client: "Nexus Fintech", amount: "₹ 60,000", due: "Jun 15, 2024", status: "Paid", services: "Compliance Review Q2 2024" },
  { id: "INV-2024-038", client: "BuildRight Corp.", amount: "₹ 45,000", due: "Jun 10, 2024", status: "Overdue", services: "Property Dispute - May 2024" },
  { id: "INV-2024-037", client: "Priya Mehta", amount: "₹ 18,000", due: "Jul 1, 2024", status: "Draft", services: "Family Law Consultation" },
];

const blankForm = { client: "", amount: "", due: "", status: "Draft", services: "" };

export default function Billing() {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ...blankForm });

  const paid = invoices.filter(i => i.status === "Paid");
  const pending = invoices.filter(i => i.status === "Pending");
  const overdue = invoices.filter(i => i.status === "Overdue");

  const handleAdd = () => {
    if (!form.client.trim() || !form.amount.trim()) return;
    const newId = `INV-2024-0${Math.floor(Math.random() * 90 + 10)}`;
    setInvoices(prev => [{ id: newId, ...form }, ...prev]);
    setForm({ ...blankForm });
    setShowModal(false);
  };

  const updateStatus = (id, status) => setInvoices(prev => prev.map(i => i.id === id ? { ...i, status } : i));

  return (
    <div>
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, width: 440, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>Create Invoice</h3>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={18} color="#6b7280" /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Client *", key: "client", placeholder: "e.g. Sharma & Associates" },
                { label: "Amount *", key: "amount", placeholder: "e.g. ₹ 50,000" },
                { label: "Due Date", key: "due", placeholder: "e.g. Jul 15, 2024" },
                { label: "Services Description", key: "services", placeholder: "e.g. Legal consultation - June 2024" },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" style={{ width: "100%" }} placeholder={placeholder} value={form[key]} onChange={(e) => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Status</label>
                <select className="form-select" value={form.status} onChange={(e) => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Draft</option><option>Pending</option><option>Paid</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Create Invoice</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} /> Create Invoice</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: "Revenue (June)", value: "₹ 8.4L", icon: <TrendingUp size={16} color="#10b981" />, bg: "#f0fdf4" },
          { label: "Outstanding", value: `${pending.length} inv.`, icon: <Clock size={16} color="#f59e0b" />, bg: "#fffbeb" },
          { label: "Overdue", value: String(overdue.length), icon: <CreditCard size={16} color="#ef4444" />, bg: "#fef2f2" },
          { label: "Paid Invoices", value: String(paid.length), icon: <TrendingUp size={16} color="#3b82f6" />, bg: "#eff6ff" },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ padding: "14px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="stat-card-label">{s.label}</span>
              <div style={{ width: 30, height: 30, background: s.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.icon}</div>
            </div>
            <div className="stat-card-value" style={{ fontSize: 20 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="panel" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 20 }}>Invoice</th>
              <th>Client</th><th>Services</th><th>Amount</th><th>Due Date</th><th>Status</th><th></th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td style={{ paddingLeft: 20, fontFamily: "monospace", fontSize: 12, color: "#6b7280" }}>{inv.id}</td>
                <td style={{ fontWeight: 500, fontSize: 13 }}>{inv.client}</td>
                <td style={{ fontSize: 12, color: "#6b7280", maxWidth: 200 }}>{inv.services}</td>
                <td style={{ fontWeight: 700, fontSize: 13 }}>{inv.amount}</td>
                <td style={{ fontSize: 12, color: "#6b7280" }}>{inv.due}</td>
                <td>
                  <select className="form-select" style={{ padding: "3px 6px", fontSize: 12, width: "auto" }} value={inv.status} onChange={(e) => updateStatus(inv.id, e.target.value)}>
                    <option>Draft</option><option>Pending</option><option>Paid</option><option>Overdue</option>
                  </select>
                </td>
                <td><button className="btn btn-ghost" style={{ padding: "4px 8px" }}><Download size={13} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
