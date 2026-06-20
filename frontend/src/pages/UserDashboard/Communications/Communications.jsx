import "./Communications.css";
import { useState } from "react";
import { Mail, Phone, MessageSquare, Clock, Plus, X } from "lucide-react";

const typeIcons = {
  email: <Mail size={15} />,
  call: <Phone size={15} />,
  message: <MessageSquare size={15} />,
};
const typeBg    = { email: "#eff6ff", call: "#f0fdf4", message: "#fef3c7" };
const typeColor = { email: "#3b82f6", call: "#10b981", message: "#f59e0b" };

const initialComms = [
  { id: 1, type: "email", from: "Sharma & Associates", subject: "Re: Merger Agreement – Urgent Revision", preview: "Please review clause 12(b) before our meeting tomorrow.", time: "10:32 AM", case: "C-2024-089", unread: true },
  { id: 2, type: "call", from: "Priya Mehta", subject: "Call – Divorce Proceeding Update", preview: "15 min call regarding custody arrangement.", time: "9:15 AM", case: "C-2024-088", unread: true },
  { id: 3, type: "email", from: "Tech Ventures Ltd.", subject: "IP Evidence Documents Attached", preview: "Please find attached the patent filings for case C-2024-087.", time: "Yesterday", case: "C-2024-087", unread: false },
  { id: 4, type: "message", from: "Advait Kumar", subject: "Hearing prep – Supreme Court", preview: "Team, let's meet at 8 AM before the hearing.", time: "Yesterday", case: "C-2024-087", unread: false },
  { id: 5, type: "email", from: "Nexus Fintech", subject: "Compliance Report Q2 – Invoice Query", preview: "We have a question about invoice INV-2024-039.", time: "Jun 17", case: "C-2024-083", unread: false },
];

const blankForm = { type: "email", from: "", subject: "", preview: "", time: "Just now", case: "", unread: true };

export default function Communications() {
  const [comms, setComms] = useState(initialComms);
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ...blankForm });

  const filtered = comms.filter(c =>
    filter === "All" || (filter === "Unread" && c.unread) || c.type === filter.toLowerCase()
  );
  const unreadCount = comms.filter(c => c.unread).length;

  const markRead = (id) => setComms(prev => prev.map(c => c.id === id ? { ...c, unread: false } : c));

  const handleAdd = () => {
    if (!form.from.trim() || !form.subject.trim()) return;
    setComms(prev => [{ id: Date.now(), ...form }, ...prev]);
    setForm({ ...blankForm });
    setShowModal(false);
  };

  return (
    <div>
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, width: 440, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>Log Communication</h3>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={18} color="#6b7280" /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Type</label>
                <select className="form-select" style={{ width: "100%" }} value={form.type} onChange={(e) => setForm(f => ({ ...f, type: e.target.value }))}>
                  <option value="email">Email</option><option value="call">Call</option><option value="message">Message</option>
                </select>
              </div>
              {[
                { label: "From / Client *", key: "from", placeholder: "e.g. Sharma & Associates" },
                { label: "Subject *", key: "subject", placeholder: "e.g. Re: Contract Review" },
                { label: "Case ID", key: "case", placeholder: "e.g. C-2024-089" },
                { label: "Preview / Notes", key: "preview", placeholder: "Brief notes..." },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" style={{ width: "100%" }} placeholder={placeholder} value={form[key]} onChange={(e) => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Log</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["All", "Unread", "Email", "Call", "Message"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "5px 14px", borderRadius: 20, border: "1px solid", fontSize: 12, fontWeight: 600, cursor: "pointer", background: filter === f ? "hsl(221,83%,53%)" : "white", color: filter === f ? "white" : "#6b7280", borderColor: filter === f ? "hsl(221,83%,53%)" : "hsl(214,32%,91%)" }}>
              {f}{f === "Unread" && unreadCount > 0 ? ` (${unreadCount})` : ""}
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} /> Log Communication</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: "Total", value: comms.length, icon: <MessageSquare size={16} color="#3b82f6" /> },
          { label: "Unread", value: unreadCount, icon: <Mail size={16} color="#ef4444" /> },
          { label: "Calls", value: comms.filter(c => c.type === "call").length, icon: <Phone size={16} color="#10b981" /> },
          { label: "Pending Replies", value: comms.filter(c => c.unread && c.type === "email").length, icon: <Clock size={16} color="#f59e0b" /> },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ padding: "14px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className="stat-card-label">{s.label}</span>{s.icon}
            </div>
            <div className="stat-card-value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="panel" style={{ padding: 0 }}>
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 32, color: "#9ca3af", fontSize: 14 }}>No communications found</div>}
        {filtered.map((c) => (
          <div key={c.id} onClick={() => markRead(c.id)} style={{ display: "flex", gap: 14, padding: "14px 20px", borderBottom: "1px solid hsl(214,32%,96%)", background: c.unread ? "hsl(221,83%,99%)" : "white", cursor: "pointer" }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: typeBg[c.type], color: typeColor[c.type], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {typeIcons[c.type]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: c.unread ? 700 : 500, fontSize: 13, color: "#111827" }}>{c.from}</span>
                <span style={{ fontSize: 11, color: "#9ca3af" }}>{c.time}</span>
              </div>
              <div style={{ fontWeight: c.unread ? 600 : 400, fontSize: 13, color: "#374151", marginTop: 1 }}>{c.subject}</div>
              <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.preview}</div>
              {c.case && <div style={{ fontSize: 11, color: "#6b7280", marginTop: 3, fontFamily: "monospace" }}>{c.case}</div>}
            </div>
            {c.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "hsl(221,83%,53%)", marginTop: 6, flexShrink: 0 }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
