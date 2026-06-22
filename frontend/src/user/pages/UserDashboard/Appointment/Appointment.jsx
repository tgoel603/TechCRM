import "./Appointment.css";
import { useMemo, useState } from "react";
import { CalendarPlus, Clock, MapPin, Phone, Plus, Search, UserRound, Video } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const initialAppointments = [
  {
    id: "APT-1042",
    client: "Apex Corp Ltd",
    matter: "Contract renewal consultation",
    date: "Jun 24, 2026",
    time: "10:30 AM",
    mode: "Video Call",
    owner: "Sarah Johnson",
    status: "Confirmed",
  },
  {
    id: "APT-1043",
    client: "Priya Sharma",
    matter: "Employment dispute intake",
    date: "Jun 24, 2026",
    time: "02:00 PM",
    mode: "Office Visit",
    owner: "David Miller",
    status: "Pending",
  },
  {
    id: "APT-1044",
    client: "Nova Pharma Ltd",
    matter: "Patent evidence review",
    date: "Jun 25, 2026",
    time: "11:15 AM",
    mode: "Phone Call",
    owner: "Elena Rostova",
    status: "Confirmed",
  },
  {
    id: "APT-1045",
    client: "GreenCore Energy",
    matter: "Environmental compliance briefing",
    date: "Jun 26, 2026",
    time: "04:30 PM",
    mode: "Video Call",
    owner: "Arjun Mehta",
    status: "Reschedule",
  },
];

const statusClass = {
  Confirmed: "appointment-status-confirmed",
  Pending: "appointment-status-pending",
  Reschedule: "appointment-status-reschedule",
};

const modeIcon = {
  "Video Call": Video,
  "Phone Call": Phone,
  "Office Visit": MapPin,
};

const weeklyTrend = [
  { day: "Mon", confirmed: 3, pending: 1 },
  { day: "Tue", confirmed: 4, pending: 2 },
  { day: "Wed", confirmed: 5, pending: 2 },
  { day: "Thu", confirmed: 3, pending: 3 },
  { day: "Fri", confirmed: 6, pending: 1 },
  { day: "Sat", confirmed: 2, pending: 1 },
];

const modeColors = {
  "Video Call": "#245bff",
  "Phone Call": "#10b981",
  "Office Visit": "#f59e0b",
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="appointment-chart-tooltip">
      {label && <div className="appointment-chart-tooltip-label">{label}</div>}
      {payload.map((item) => (
        <div className="appointment-chart-tooltip-row" key={item.name}>
          <span style={{ background: item.color || item.fill || item.payload?.color }} />
          {item.name}: <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
};

export default function Appointment() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [query, setQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newClient, setNewClient] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newAppointment, setNewAppointment] = useState({
    client: "",
    matter: "",
    date: "Jun 24, 2026",
    time: "10:00 AM",
    mode: "Video Call",
    owner: "Sarah Johnson",
    status: "Pending",
  });

  const filteredAppointments = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    if (!cleanQuery) return appointments;

    return appointments.filter((appointment) =>
      [appointment.id, appointment.client, appointment.matter, appointment.owner, appointment.status]
        .join(" ")
        .toLowerCase()
        .includes(cleanQuery)
    );
  }, [appointments, query]);

  const addAppointment = () => {
    if (!newClient.trim()) return;

    setAppointments((current) => [
      {
        id: `APT-${Date.now().toString().slice(-4)}`,
        client: newClient.trim(),
        matter: "Client consultation",
        date: newDate || "TBD",
        time: newTime || "TBD",
        mode: "Video Call",
        owner: "Sarah Johnson",
        status: "Pending",
      },
      ...current,
    ]);
    setNewClient("");
    setNewDate("");
    setNewTime("");
  };

  const submitAppointment = (event) => {
    event.preventDefault();
    if (!newAppointment.client.trim()) return;

    setAppointments((current) => [
      {
        id: `APT-${Date.now().toString().slice(-4)}`,
        client: newAppointment.client.trim(),
        matter: newAppointment.matter.trim() || "Client consultation",
        date: newAppointment.date || "TBD",
        time: newAppointment.time || "TBD",
        mode: newAppointment.mode,
        owner: newAppointment.owner,
        status: newAppointment.status,
      },
      ...current,
    ]);
    setNewAppointment({
      client: "",
      matter: "",
      date: "Jun 24, 2026",
      time: "10:00 AM",
      mode: "Video Call",
      owner: "Sarah Johnson",
      status: "Pending",
    });
    setShowAddModal(false);
  };

  const confirmedCount = appointments.filter((appointment) => appointment.status === "Confirmed").length;
  const pendingCount = appointments.filter((appointment) => appointment.status === "Pending").length;

  const modeChartData = useMemo(
    () =>
      Object.keys(modeIcon).map((mode) => ({
        name: mode,
        value: appointments.filter((appointment) => appointment.mode === mode).length,
        color: modeColors[mode],
      })),
    [appointments]
  );

  const statusChartData = useMemo(
    () =>
      ["Confirmed", "Pending", "Reschedule"].map((status) => ({
        name: status,
        value: appointments.filter((appointment) => appointment.status === status).length,
      })),
    [appointments]
  );

  return (
    <div className="appointment-page">
      <div className="appointment-toolbar appointment-animate">
        <div className="appointment-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search appointments..."
          />
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={15} /> Add Appointment
        </button>
      </div>

      {showAddModal && (
        <div className="appointment-modal-backdrop" onClick={() => setShowAddModal(false)}>
          <form className="appointment-modal" onSubmit={submitAppointment} onClick={(event) => event.stopPropagation()}>
            <div className="appointment-modal-header">
              <div>
                <h3>Add Appointment</h3>
                <p>Schedule a client meeting, call, or in-office consultation.</p>
              </div>
              <button type="button" onClick={() => setShowAddModal(false)}>x</button>
            </div>

            <div className="appointment-modal-grid">
              <label>
                <span>Client Name *</span>
                <input
                  autoFocus
                  value={newAppointment.client}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, client: event.target.value }))}
                  placeholder="e.g. Apex Corp Ltd"
                />
              </label>
              <label>
                <span>Matter</span>
                <input
                  value={newAppointment.matter}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, matter: event.target.value }))}
                  placeholder="e.g. Contract renewal consultation"
                />
              </label>
              <label>
                <span>Date</span>
                <input
                  value={newAppointment.date}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, date: event.target.value }))}
                  placeholder="Jun 24, 2026"
                />
              </label>
              <label>
                <span>Time</span>
                <input
                  value={newAppointment.time}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, time: event.target.value }))}
                  placeholder="10:00 AM"
                />
              </label>
              <label>
                <span>Mode</span>
                <select
                  value={newAppointment.mode}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, mode: event.target.value }))}
                >
                  <option>Video Call</option>
                  <option>Phone Call</option>
                  <option>Office Visit</option>
                </select>
              </label>
              <label>
                <span>Owner</span>
                <select
                  value={newAppointment.owner}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, owner: event.target.value }))}
                >
                  <option>Sarah Johnson</option>
                  <option>David Miller</option>
                  <option>Elena Rostova</option>
                  <option>Arjun Mehta</option>
                </select>
              </label>
              <label>
                <span>Status</span>
                <select
                  value={newAppointment.status}
                  onChange={(event) => setNewAppointment((prev) => ({ ...prev, status: event.target.value }))}
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Reschedule</option>
                </select>
              </label>
            </div>

            <div className="appointment-modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Add Appointment</button>
            </div>
          </form>
        </div>
      )}

      <div className="stats-grid appointment-stats">
        {[
          { label: "Total Appointments", value: appointments.length, sub: "Active schedule" },
          { label: "Confirmed", value: confirmedCount, sub: "Ready to meet" },
          { label: "Pending", value: pendingCount, sub: "Awaiting response" },
          { label: "This Week", value: 9, sub: "Client touchpoints" },
        ].map((stat, index) => (
          <div className="stat-card appointment-stat-card appointment-animate" key={stat.label} style={{ animationDelay: `${index * 70}ms` }}>
            <span className="stat-card-label">{stat.label}</span>
            <div className="stat-card-value">{stat.value}</div>
            <span className="appointment-stat-sub">{stat.sub}</span>
          </div>
        ))}
      </div>

      <div className="panel appointment-create-panel appointment-animate">
        <div className="appointment-create-heading">
          <CalendarPlus size={18} />
          <span>Quick Schedule</span>
        </div>
        <input
          className="form-input"
          value={newClient}
          onChange={(event) => setNewClient(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && addAppointment()}
          placeholder="Client name"
        />
        <input
          className="form-input"
          value={newDate}
          onChange={(event) => setNewDate(event.target.value)}
          placeholder="Date"
        />
        <input
          className="form-input"
          value={newTime}
          onChange={(event) => setNewTime(event.target.value)}
          placeholder="Time"
        />
      </div>

      <div className="appointment-chart-grid">
        <div className="panel appointment-chart-panel appointment-animate">
          <div className="appointment-panel-title">
            Weekly Appointment Trend
            <span>Confirmed vs pending</span>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={weeklyTrend} barSize={18} barCategoryGap="28%" margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(214, 32%, 93%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(36, 91, 255, 0.06)" }} />
              <Bar dataKey="confirmed" name="Confirmed" fill="#245bff" radius={[6, 6, 0, 0]} animationDuration={900} />
              <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[6, 6, 0, 0]} animationDuration={900} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel appointment-chart-panel appointment-animate" style={{ animationDelay: "90ms" }}>
          <div className="appointment-panel-title">
            Meeting Mode Split
            <span>Current appointments</span>
          </div>
          <div className="appointment-donut-wrap">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie
                  data={modeChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={4}
                  dataKey="value"
                  animationDuration={900}
                >
                  {modeChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="appointment-chart-legend">
              {modeChartData.map((entry) => (
                <div key={entry.name}>
                  <span style={{ background: entry.color }} />
                  <strong>{entry.name}</strong>
                  <em>{entry.value}</em>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="panel appointment-status-panel appointment-animate" style={{ animationDelay: "140ms" }}>
          <div className="appointment-panel-title">
            Status Health
            <span>Live queue</span>
          </div>
          {statusChartData.map((status) => {
            const width = appointments.length ? Math.max((status.value / appointments.length) * 100, 8) : 0;
            return (
              <div className="appointment-status-bar-row" key={status.name}>
                <div>
                  <span>{status.name}</span>
                  <strong>{status.value}</strong>
                </div>
                <div className="appointment-status-track">
                  <span className={`appointment-status-fill appointment-status-fill-${status.name.toLowerCase()}`} style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="appointment-grid">
        {filteredAppointments.map((appointment, index) => {
          const ModeIcon = modeIcon[appointment.mode] || CalendarPlus;

          return (
            <div className="panel appointment-card appointment-animate" key={appointment.id} style={{ animationDelay: `${index * 60}ms` }}>
              <div className="appointment-card-header">
                <div>
                  <div className="appointment-client">{appointment.client}</div>
                  <div className="appointment-id">{appointment.id}</div>
                </div>
                <span className={`appointment-status ${statusClass[appointment.status] || ""}`}>
                  {appointment.status}
                </span>
              </div>

              <p className="appointment-matter">{appointment.matter}</p>

              <div className="appointment-details">
                <div>
                  <Clock size={14} />
                  <span>{appointment.date} at {appointment.time}</span>
                </div>
                <div>
                  <ModeIcon size={14} />
                  <span>{appointment.mode}</span>
                </div>
                <div>
                  <UserRound size={14} />
                  <span>{appointment.owner}</span>
                </div>
              </div>

              <div className="appointment-card-footer">
                <button className="btn btn-secondary">View Details</button>
                <button className="btn btn-primary">Join / Start</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
