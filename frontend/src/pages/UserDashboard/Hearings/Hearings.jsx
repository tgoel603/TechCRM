import "./Hearings.css";
import { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Clock, User, Plus } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell } from "recharts";

const hearings = [
  { id: "H-089", case: "C-2024-089", title: "Sharma Merger Dispute", court: "Delhi High Court", judge: "Hon. S. Kapoor", date: "Jun 22, 2024", time: "10:00 AM", attorney: "Advait Kumar", status: "Upcoming", room: "Court Room 4" },
  { id: "H-088", case: "C-2024-083", title: "Nexus Fintech Compliance", court: "Delhi High Court", judge: "Hon. R. Sharma", date: "Jun 23, 2024", time: "2:30 PM", attorney: "Meera Pillai", status: "Upcoming", room: "Court Room 2" },
  { id: "H-087", case: "C-2024-087", title: "TechVentures IP Case", court: "Supreme Court", judge: "Hon. A. Nair", date: "Jun 25, 2024", time: "11:00 AM", attorney: "Advait Kumar", status: "Upcoming", room: "Bench 7" },
  { id: "H-086", case: "C-2024-085", title: "BuildRight Property", court: "District Court", judge: "Hon. P. Rao", date: "Jul 1, 2024", time: "3:00 PM", attorney: "Riya Sinha", status: "Scheduled", room: "Court Room 1" },
  { id: "H-085", case: "C-2024-084", title: "Singh Employment Case", court: "Labour Court", judge: "Hon. K. Verma", date: "Jul 12, 2024", time: "9:30 AM", attorney: "Riya Sinha", status: "Scheduled", room: "Chamber 3" },
  { id: "H-084", case: "C-2024-086", title: "Kumar Criminal Defense", court: "Sessions Court", judge: "Hon. D. Joshi", date: "May 10, 2024", time: "11:00 AM", attorney: "Meera Pillai", status: "Completed", room: "Court Room 5" },
];

const statusMap = { Upcoming: "badge-blue", Scheduled: "badge-orange", Completed: "badge-green" };
const STATUS_BAR_COLORS = { Upcoming: "#2563eb", Scheduled: "#f59e0b", Completed: "#16a34a" };

// Animates a number from 0 up to its target value.
function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);

  useEffect(() => {
    startRef.current = null;
    let frame;
    const step = (timestamp) => {
      if (startRef.current === null) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function AnimatedStatCard({ stat, index }) {
  const numeric = parseInt(stat.value, 10);
  const animated = useCountUp(Number.isNaN(numeric) ? 0 : numeric);
  return (
    <div className="stat-card hearing-stat-card" key={stat.label} style={{ animationDelay: `${index * 70}ms` }}>
      <span className="stat-card-label">{stat.label}</span>
      <div className="stat-card-value">{Number.isNaN(numeric) ? stat.value : animated}</div>
      <div style={{ fontSize: 12, color: "#6b7280" }}>{stat.sub}</div>
    </div>
  );
}

export default function Hearings() {
  const statusChartData = ["Upcoming", "Scheduled", "Completed"].map((status) => ({
    name: status,
    value: hearings.filter((h) => h.status === status).length,
  }));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div />
        <button className="btn btn-primary"><Plus size={15} /> Schedule Hearing</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: "Total Hearings", value: "28", sub: "This month" },
          { label: "Upcoming", value: "12", sub: "Next 14 days" },
          { label: "Completed", value: "16", sub: "This month" },
          { label: "Adjourned", value: "3", sub: "To reschedule" },
        ].map((s, i) => (
          <AnimatedStatCard stat={s} index={i} key={s.label} />
        ))}
      </div>

      <div className="panel hearings-chart-panel">
        <div className="hearings-chart-title">Hearings by Status (this list)</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={statusChartData} barSize={40}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 32%, 91%)" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 16%, 47%)" }} axisLine={false} tickLine={false} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "hsl(215, 16%, 47%)" }} axisLine={false} tickLine={false} width={28} />
            <Tooltip cursor={{ fill: "hsl(213, 27%, 97%)" }} contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid hsl(214, 32%, 91%)" }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={900} animationEasing="ease-out">
              {statusChartData.map((entry) => (
                <Cell key={entry.name} fill={STATUS_BAR_COLORS[entry.name] || "#9ca3af"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {hearings.map((h, index) => (
          <div className="panel hearing-card-anim" key={h.id} style={{ display: "flex", flexDirection: "column", gap: 12, animationDelay: `${index * 60}ms` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#111827" }}>{h.title}</div>
                <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>{h.case}</div>
              </div>
              <span className={`badge ${statusMap[h.status] || "badge-gray"}`}>{h.status}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#374151" }}>
                <MapPin size={13} color="#6b7280" />
                <span>{h.court}</span>
                <span style={{ color: "#d1d5db" }}>·</span>
                <span style={{ color: "#6b7280" }}>{h.room}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#374151" }}>
                <Calendar size={13} color="#6b7280" />
                <span>{h.date}</span>
                <Clock size={13} color="#6b7280" style={{ marginLeft: 4 }} />
                <span>{h.time}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#374151" }}>
                <User size={13} color="#6b7280" />
                <span>{h.judge}</span>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTop: "1px solid hsl(214,32%,91%)" }}>
              <span style={{ fontSize: 12, color: "#6b7280" }}>Attorney: <strong style={{ color: "#374151" }}>{h.attorney}</strong></span>
              <button className="btn btn-secondary" style={{ fontSize: 12, padding: "5px 12px" }}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}