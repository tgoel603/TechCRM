import "./Contracts.css";
import { FileSignature, Plus, MoreHorizontal, Eye } from "lucide-react";

const contracts = [
  { id: "CON-2024-021", title: "Merger & Acquisition Agreement", client: "Sharma & Associates", value: "₹ 2.4 Cr", status: "Under Review", signed: false, created: "Jun 10, 2024", expires: "Dec 31, 2024" },
  { id: "CON-2024-020", title: "IP License Agreement", client: "Tech Ventures Ltd.", value: "₹ 85 L", status: "Signed", signed: true, created: "Jun 5, 2024", expires: "Jun 4, 2026" },
  { id: "CON-2024-019", title: "Property Sale Deed", client: "BuildRight Corp.", value: "₹ 4.2 Cr", status: "Pending Signature", signed: false, created: "May 28, 2024", expires: "Aug 28, 2024" },
  { id: "CON-2024-018", title: "Employment Settlement Agreement", client: "Ananya Singh", value: "₹ 18 L", status: "Signed", signed: true, created: "May 20, 2024", expires: "N/A" },
  { id: "CON-2024-017", title: "Compliance Services Agreement", client: "Nexus Fintech", value: "₹ 60 L/yr", status: "Active", signed: true, created: "May 15, 2024", expires: "May 14, 2025" },
  { id: "CON-2024-016", title: "Legal Retainer Agreement", client: "Sharma & Associates", value: "₹ 12 L/yr", status: "Active", signed: true, created: "Jan 1, 2024", expires: "Dec 31, 2024" },
];

const statusMap = {
  "Under Review": "badge-orange",
  "Signed": "badge-green",
  "Pending Signature": "badge-blue",
  "Active": "badge-purple",
  "Expired": "badge-gray",
};

export default function Contracts() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
        <button className="btn btn-primary"><Plus size={15} /> New Contract</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: "Total Contracts", value: "48" },
          { label: "Active", value: "31" },
          { label: "Pending Signature", value: "8" },
          { label: "Expiring Soon", value: "5" },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ padding: "14px 18px" }}>
            <span className="stat-card-label">{s.label}</span>
            <div className="stat-card-value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="panel" style={{ padding: 0 }}>
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 20 }}>Contract ID</th>
              <th>Title</th>
              <th>Client</th>
              <th>Value</th>
              <th>Status</th>
              <th>Created</th>
              <th>Expires</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c) => (
              <tr key={c.id}>
                <td style={{ paddingLeft: 20, fontFamily: "monospace", fontSize: 12, color: "#6b7280" }}>{c.id}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <FileSignature size={14} color="#6b7280" />
                    <span style={{ fontWeight: 500, fontSize: 13 }}>{c.title}</span>
                  </div>
                </td>
                <td style={{ fontSize: 13 }}>{c.client}</td>
                <td style={{ fontWeight: 600, fontSize: 13 }}>{c.value}</td>
                <td><span className={`badge ${statusMap[c.status] || "badge-gray"}`}>{c.status}</span></td>
                <td style={{ fontSize: 12, color: "#6b7280" }}>{c.created}</td>
                <td style={{ fontSize: 12, color: "#6b7280" }}>{c.expires}</td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px" }}><Eye size={13} /></button>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px" }}><MoreHorizontal size={13} /></button>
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
