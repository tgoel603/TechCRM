import "./Team.css";
import { useState } from "react";
import { Mail, Phone, Briefcase, Plus, X } from "lucide-react";

const colorOptions = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4", "#f97316", "#84cc16"];

const initialTeam = [
  { id: 1, name: "Advait Kumar",  initials: "AK", role: "Senior Attorney", dept: "Corporate & IP", email: "advait.k@techcrm.in",   phone: "+91 98100 11234", status: "Active", color: "#3b82f6", cases: 52 },
  { id: 2, name: "Riya Sinha",    initials: "RS", role: "Associate Attorney", dept: "Family Law",    email: "riya.s@techcrm.in",     phone: "+91 99200 55678", status: "Active", color: "#10b981", cases: 38 },
  { id: 3, name: "Meera Pillai",  initials: "MP", role: "Senior Attorney", dept: "Criminal Law",  email: "meera.p@techcrm.in",    phone: "+91 97300 22345", status: "Active", color: "#8b5cf6", cases: 44 },
  { id: 4, name: "Karan Verma",   initials: "KV", role: "Junior Attorney",  dept: "Real Estate",   email: "karan.v@techcrm.in",    phone: "+91 96400 33456", status: "On Leave", color: "#f59e0b", cases: 12 },
  { id: 5, name: "Shreya Nair",   initials: "SN", role: "Paralegal",        dept: "Corporate",     email: "shreya.n@techcrm.in",   phone: "+91 95500 44567", status: "Active", color: "#ef4444", cases: 0 },
  { id: 6, name: "Pradeep Kumar", initials: "PK", role: "Legal Researcher",  dept: "All Depts",    email: "pradeep.k@techcrm.in",  phone: "+91 94600 55678", status: "Active", color: "#06b6d4", cases: 0 },
];

const blankForm = { name: "", role: "", dept: "", email: "", phone: "", status: "Active", initials: "", color: "#3b82f6", cases: 0 };

export default function Team() {
  const [team, setTeam] = useState(initialTeam);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ...blankForm });

  const attorneys = team.filter(m => m.role.toLowerCase().includes("attorney"));
  const onLeave = team.filter(m => m.status === "On Leave");

  const handleAdd = () => {
    if (!form.name.trim() || !form.role.trim()) return;
    const initials = form.initials || form.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    setTeam(prev => [...prev, { id: Date.now(), ...form, initials }]);
    setForm({ ...blankForm });
    setShowModal(false);
  };

  const updateStatus = (id, status) => setTeam(prev => prev.map(m => m.id === id ? { ...m, status } : m));

  return (
    <div>
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", borderRadius: 16, padding: 28, width: 480, boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: "#111827" }}>Add Team Member</h3>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={18} color="#6b7280" /></button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Full Name *", key: "name", placeholder: "e.g. Priya Verma" },
                { label: "Initials",    key: "initials", placeholder: "e.g. PV" },
                { label: "Role *",      key: "role", placeholder: "e.g. Senior Attorney" },
                { label: "Department",  key: "dept", placeholder: "e.g. Corporate" },
                { label: "Email",       key: "email", placeholder: "e.g. priya@firm.com" },
                { label: "Phone",       key: "phone", placeholder: "+91 9XXXXXXXXX" },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" style={{ width: "100%" }} placeholder={placeholder} value={form[key]} onChange={(e) => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Avatar Color</label>
              <div style={{ display: "flex", gap: 8 }}>
                {colorOptions.map(c => (
                  <button key={c} onClick={() => setForm(f => ({ ...f, color: c }))} style={{ width: 28, height: 28, borderRadius: "50%", background: c, border: form.color === c ? "3px solid #111827" : "3px solid transparent", cursor: "pointer" }} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Member</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} /> Add Member</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: "Total Members", value: team.length },
          { label: "Attorneys", value: attorneys.length },
          { label: "Support Staff", value: team.length - attorneys.length },
          { label: "On Leave", value: onLeave.length },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ padding: "14px 18px" }}>
            <span className="stat-card-label">{s.label}</span>
            <div className="stat-card-value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {team.map((m) => (
          <div className="panel" key={m.id} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: m.color, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, flexShrink: 0 }}>
                {m.initials}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>{m.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280" }}>{m.role}</div>
              </div>
              <select className="form-select" style={{ padding: "3px 6px", fontSize: 11, width: "auto" }} value={m.status} onChange={(e) => updateStatus(m.id, e.target.value)}>
                <option>Active</option><option>On Leave</option><option>Inactive</option>
              </select>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#374151" }}><Briefcase size={12} color="#9ca3af" /><span>{m.dept}</span></div>
              {m.email && <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#374151" }}><Mail size={12} color="#9ca3af" /><span>{m.email}</span></div>}
              {m.phone && <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "#374151" }}><Phone size={12} color="#9ca3af" /><span>{m.phone}</span></div>}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTop: "1px solid hsl(214,32%,91%)" }}>
              <span style={{ fontSize: 12, color: "#6b7280" }}>Active cases: <strong style={{ color: "#111827" }}>{m.cases}</strong></span>
              <span className={`badge ${m.status === "Active" ? "badge-green" : "badge-orange"}`}>{m.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
