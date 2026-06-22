import "./Tasks.css";
import { useState } from "react";
import { Plus, CheckSquare, Square, Clock, Flag, Trash2 } from "lucide-react";

const priorityColors = { High: "#ef4444", Medium: "#f59e0b", Low: "#10b981" };
const avatarColors = { AK: "#3b82f6", RS: "#10b981", MP: "#8b5cf6", KV: "#f59e0b" };

const initialTasks = [
  { id: 1, title: "File motion for Sharma merger case", case: "C-2024-089", due: "Jun 22", priority: "High", assignee: "AK", done: false },
  { id: 2, title: "Review NDA draft – TechVentures IP", case: "C-2024-087", due: "Jun 23", priority: "High", assignee: "AK", done: false },
  { id: 3, title: "Client meeting – Priya Mehta", case: "C-2024-088", due: "Jun 24", priority: "Medium", assignee: "RS", done: true },
  { id: 4, title: "Submit compliance report – Nexus", case: "C-2024-083", due: "Jun 25", priority: "Medium", assignee: "MP", done: false },
  { id: 5, title: "Court appearance prep – Supreme Court", case: "C-2024-087", due: "Jun 25", priority: "High", assignee: "AK", done: false },
  { id: 6, title: "Property deed verification", case: "C-2024-085", due: "Jul 1", priority: "Low", assignee: "RS", done: false },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");

  const filtered = tasks.filter((t) => {
    if (filter === "Done") return t.done;
    if (filter === "Active") return !t.done;
    if (filter === "High") return t.priority === "High" && !t.done;
    return true;
  });

  const toggleTask = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));
  const handleAdd = () => {
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), title: newTask, case: "-", due: "TBD", priority, assignee: "AK", done: false }]);
    setNewTask("");
  };

  return (
    <div>
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: "Total Tasks", value: tasks.length },
          { label: "Pending", value: tasks.filter(t => !t.done).length },
          { label: "Completed", value: tasks.filter(t => t.done).length },
          { label: "High Priority", value: tasks.filter(t => t.priority === "High" && !t.done).length },
        ].map((s, i) => (
          <div className="stat-card" key={i} style={{ padding: "14px 18px" }}>
            <span className="stat-card-label">{s.label}</span>
            <div className="stat-card-value" style={{ fontSize: 22 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <input
          className="form-input"
          style={{ flex: 1 }}
          placeholder="Add a new task and press Enter..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }}
        />
        <select className="form-select" style={{ width: 120 }} value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option><option>Medium</option><option>Low</option>
        </select>
        <button className="btn btn-primary" onClick={handleAdd}><Plus size={15} /> Add Task</button>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {["All", "Active", "Done", "High"].map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "5px 14px", borderRadius: 20, border: "1px solid", fontSize: 12, fontWeight: 600, cursor: "pointer", background: filter === f ? "hsl(221,83%,53%)" : "white", color: filter === f ? "white" : "#6b7280", borderColor: filter === f ? "hsl(221,83%,53%)" : "hsl(214,32%,91%)" }}>
            {f}
          </button>
        ))}
      </div>

      <div className="panel" style={{ padding: 0 }}>
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 32, color: "#9ca3af", fontSize: 14 }}>No tasks found</div>}
        {filtered.map((t) => (
          <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderBottom: "1px solid hsl(214,32%,96%)", opacity: t.done ? 0.6 : 1 }}>
            <button onClick={() => toggleTask(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: t.done ? "#10b981" : "#d1d5db", padding: 0, display: "flex" }}>
              {t.done ? <CheckSquare size={18} /> : <Square size={18} />}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500, fontSize: 13, color: "#111827", textDecoration: t.done ? "line-through" : "none" }}>{t.title}</div>
              <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2, fontFamily: "monospace" }}>{t.case}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6b7280" }}>
              <Clock size={12} /> {t.due}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: priorityColors[t.priority] }}>
              <Flag size={12} /> {t.priority}
            </div>
            <div className="avatar-sm" style={{ background: avatarColors[t.assignee] || "#6b7280", width: 24, height: 24, fontSize: 10 }}>{t.assignee}</div>
            <button onClick={() => deleteTask(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#d1d5db", padding: 4 }} onMouseEnter={e => e.currentTarget.style.color = "#ef4444"} onMouseLeave={e => e.currentTarget.style.color = "#d1d5db"}>
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
