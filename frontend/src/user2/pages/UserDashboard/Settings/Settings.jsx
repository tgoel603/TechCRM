import "./Settings.css";
import { useState } from "react";
import { User, Shield, Bell, Building, CreditCard, Key } from "lucide-react";

const tabs = [
  { id: "profile",       label: "Profile",       icon: <User size={15} /> },
  { id: "firm",          label: "Firm",           icon: <Building size={15} /> },
  { id: "security",      label: "Security",       icon: <Shield size={15} /> },
  { id: "notifications", label: "Notifications",  icon: <Bell size={15} /> },
  { id: "billing",       label: "Billing Plan",   icon: <CreditCard size={15} /> },
  { id: "api",           label: "API Keys",       icon: <Key size={15} /> },
];

function Toggle({ on, onClick }) {
  return (
    <button onClick={onClick} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
      <div style={{ width: 36, height: 20, borderRadius: 10, background: on ? "hsl(221,83%,53%)" : "hsl(214,32%,85%)", position: "relative", transition: "background 0.2s" }}>
        <div style={{ position: "absolute", width: 16, height: 16, background: "white", borderRadius: "50%", top: 2, left: on ? 18 : 2, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
      </div>
    </button>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({ firstName: "Advait", lastName: "Kumar", email: "advait.k@techcrm.in", phone: "+91 98100 11234", barNo: "D/1234/2015", specialization: "Corporate & IP Law" });
  const [firm, setFirm] = useState({ name: "TechCRM Legal Associates", gst: "27AABCU9603R1Z2", barCouncil: "BCI/DEL/F/2012/001234", address: "14, Connaught Place, New Delhi - 110001" });
  const [notifs, setNotifs] = useState({ hearings: true, newClient: true, documents: true, tasks: true, invoicePaid: false, mentions: false });

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const notifItems = [
    { key: "hearings",    label: "Hearing reminders",    sub: "24 hours and 1 hour before" },
    { key: "newClient",   label: "New client assigned",  sub: "When a case is assigned to you" },
    { key: "documents",   label: "Document uploaded",    sub: "When documents are added to your cases" },
    { key: "tasks",       label: "Task due soon",        sub: "24 hours before task deadline" },
    { key: "invoicePaid", label: "Invoice paid",         sub: "When a client pays an invoice" },
    { key: "mentions",    label: "Team mentions",        sub: "When someone mentions you in a comment" },
  ];

  return (
    <div style={{ display: "flex", gap: 20 }}>
      <div className="panel" style={{ width: 200, padding: "12px 8px", flexShrink: 0, height: "fit-content" }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 12px", borderRadius: 8, background: activeTab === t.id ? "hsl(221,83%,53%)" : "transparent", color: activeTab === t.id ? "white" : "#6b7280", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500, marginBottom: 2, textAlign: "left" }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1 }}>
        {activeTab === "profile" && (
          <div className="panel">
            <div className="panel-title" style={{ marginBottom: 20 }}>Profile Settings</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "hsl(221,83%,53%)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700 }}>
                {profile.firstName[0]}{profile.lastName[0]}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{profile.firstName} {profile.lastName}</div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>{profile.specialization}</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { label: "First Name", key: "firstName" },
                { label: "Last Name", key: "lastName" },
                { label: "Email", key: "email" },
                { label: "Phone", key: "phone" },
                { label: "Bar Enrollment No.", key: "barNo" },
                { label: "Specialization", key: "specialization" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" style={{ width: "100%" }} value={profile[key]} onChange={(e) => setProfile(p => ({ ...p, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
            <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}>{saved ? "✓ Saved!" : "Save Changes"}</button>
          </div>
        )}

        {activeTab === "firm" && (
          <div className="panel">
            <div className="panel-title" style={{ marginBottom: 20 }}>Firm Settings</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ gridColumn: "1/-1" }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Firm Name</label>
                <input className="form-input" style={{ width: "100%" }} value={firm.name} onChange={(e) => setFirm(f => ({ ...f, name: e.target.value }))} />
              </div>
              {[
                { label: "GST Number", key: "gst" },
                { label: "Bar Council Registration", key: "barCouncil" },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" style={{ width: "100%" }} value={firm[key]} onChange={(e) => setFirm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
              <div style={{ gridColumn: "1/-1" }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>Office Address</label>
                <input className="form-input" style={{ width: "100%" }} value={firm.address} onChange={(e) => setFirm(f => ({ ...f, address: e.target.value }))} />
              </div>
            </div>
            <button className="btn btn-primary" onClick={save} style={{ marginTop: 16 }}>{saved ? "✓ Saved!" : "Save Changes"}</button>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="panel">
            <div className="panel-title" style={{ marginBottom: 20 }}>Notification Preferences</div>
            {notifItems.map(({ key, label, sub }) => (
              <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid hsl(214,32%,96%)" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{label}</div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>{sub}</div>
                </div>
                <Toggle on={notifs[key]} onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))} />
              </div>
            ))}
          </div>
        )}

        {activeTab === "security" && (
          <div className="panel">
            <div className="panel-title" style={{ marginBottom: 20 }}>Security</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {["Current Password", "New Password", "Confirm Password"].map((label, i) => (
                <div key={i}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 }}>{label}</label>
                  <input className="form-input" type="password" placeholder="••••••••" />
                </div>
              ))}
              <button className="btn btn-primary" onClick={save} style={{ width: "fit-content" }}>{saved ? "✓ Updated!" : "Update Password"}</button>
            </div>
          </div>
        )}

        {(activeTab === "billing" || activeTab === "api") && (
          <div className="panel">
            <div className="panel-title">{tabs.find(t => t.id === activeTab)?.label}</div>
            <div style={{ padding: "40px 0", textAlign: "center", color: "#9ca3af", fontSize: 14 }}>This section is coming soon.</div>
          </div>
        )}
      </div>
    </div>
  );
}
